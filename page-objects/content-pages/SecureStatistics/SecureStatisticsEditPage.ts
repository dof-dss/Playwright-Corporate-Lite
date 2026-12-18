import { Page, Locator, expect } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { CKEditor } from '../../base-pages/CKEditor';
import { CreatePages } from '../../base-pages/CreatePages';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';
import { UploadMediaHelper } from '@helpers/general/UploadMediaHelper';
import type { SecureStatisticsSaveData } from './SecureStatisticsCreatePage';

export type SecureStatisticsEditSaveData = SecureStatisticsSaveData;

export class SecureStatisticsEditPage
{
  // logging
  private readonly testSteps: TestSteps;

  // pages
  private readonly ckeditor: CKEditor;
  private readonly createPages: CreatePages;
  private readonly uploadMediaHelper: UploadMediaHelper;

  // locators
  private readonly SecureStatisticsTitleField: Locator;
  private readonly SecureStatisticsSummaryField: Locator;
  private readonly publishedDateField: Locator;
  private readonly publicationSeriesField: Locator;
  private readonly publicationTypesField: Locator;
  private readonly externalPublicationURLField: Locator;
  private readonly externalPublicationLinkTextField: Locator;

  constructor(
    private readonly page: Page,
    private testSetUpData: typeof TestSetUpData,
    private testData: typeof TestData
  )
  {
    this.testSteps = new TestSteps();
    this.createPages = new CreatePages(page, this.testSetUpData, this.testData);
    this.ckeditor = new CKEditor(page, this.testSetUpData, this.testData);
    this.uploadMediaHelper = new UploadMediaHelper(page, this.testSetUpData, this.testData);

    this.SecureStatisticsTitleField = page.locator('#edit-title-0-value');
    this.SecureStatisticsSummaryField = page.locator('#edit-field-summary-0-value');
    this.publishedDateField = page.locator('#edit-field-published-date-0-value-date');
    this.publicationSeriesField = page.locator('#edit-field-publication-series');
    this.publicationTypesField = page.locator('#edit-field-publication-type');
    this.externalPublicationURLField = page.locator('#edit-field-external-publication-0-uri');
    this.externalPublicationLinkTextField = page.locator('#edit-field-external-publication-0-title');
  }

  // ------------------------ asserts ------------------------

  async editSecureStatisticsPageURLCheck()
  {
    await this.testSteps.LogInfo('Verifying URL contains "edit"');
    await expect(this.page).toHaveURL(/\/edit/);
  }

  async returnFromPreviewSecureStatisticsPageURLCheck()
  {
    await this.testSteps.LogInfo('Verifying URL contains "/node/.+/edit\\?uuid"');
    await expect(this.page).toHaveURL(new RegExp('/node/.+/edit\\?uuid'));
  }

  // ------------------------ editing secure market form ------------------------

  async editSecureStatisticsTitle(SecureStatisticsTitle: string)
  {
    await this.testSteps.LogInfo(`Entering "${SecureStatisticsTitle}" into the Title field`);
    await this.SecureStatisticsTitleField.fill(SecureStatisticsTitle);
  }

  async editSecureStatisticsSummary(SecureStatisticsSummary: string)
  {
    await this.testSteps.LogInfo(`Entering "${SecureStatisticsSummary}" into the Summary field`);
    await this.SecureStatisticsSummaryField.fill(SecureStatisticsSummary);
  }

  async editPublishedDate(publishedDate: string)
  {
    await this.testSteps.LogInfo(`Entering "${publishedDate}" into the Published date field`);
    await this.publishedDateField.fill(publishedDate);
  }

  async selectPublicationSeries(publicationSeries: string)
  {
    await this.testSteps.LogInfo(`Selecting "${publicationSeries}" from the Publication Series dropdown`);
    await this.publicationSeriesField.selectOption({ label: publicationSeries });
  }

  async selectPublicationTypes(publicationTypes: string[])
  {
    await this.testSteps.LogInfo(`Selecting publication type(s): "${publicationTypes.join(', ')}"`);
    const publicationTypeDropdown = this.page.locator('#edit_field_publication_type_chosen');
    await publicationTypeDropdown.locator('a.search-choice-close[data-option-array-index="2"]').click();

    for (const publicationType of publicationTypes)
    {
      const search = publicationTypeDropdown.getByRole('textbox');
      await search.click();
      await search.pressSequentially(publicationType);
      await publicationTypeDropdown.locator('.chosen-results').getByText(publicationType, { exact: true }).click();
    }
  }

  async selectStatistics(statistics: string[])
  {
    for (const [level, statistic] of statistics.entries())
    {
      const statisticField = level === 0
        ? this.page.locator('#edit-field-site-topics-shs-0-0')
        : this.page.locator(`#edit-field-site-topics-shs-0-${level}`);
      await this.testSteps.LogInfo(`Selecting statistic "${statistic}" at Statistics level ${level + 1}`);
      await statisticField.selectOption({ label: statistic });
    }
  }

  async selectResearch(research: string[])
  {
    for (const [level, researchItem] of research.entries())
    {
      const researchField = level === 0
        ? this.page.locator('#edit-field-research-support-shs-0-0')
        : this.page.locator(`#edit-field-research-support-shs-0-${level}`);
      await this.testSteps.LogInfo(`Selecting research "${researchItem}" at Research level ${level + 1}`);
      await researchField.selectOption({ label: researchItem });
    }
  }

  async editExternalPublicationURL(url: string)
  {
    await this.testSteps.LogInfo(`Entering "${url}" into the External publication URL field`);
    await this.externalPublicationURLField.fill(url);
  }

  async editExternalPublicationLinkText(linkText: string)
  {
    await this.testSteps.LogInfo(`Entering "${linkText}" into the External publication Link text field`);
    await this.externalPublicationLinkTextField.fill(linkText);
  }

  // ------------------------ actions related to secure market editing ------------------------

  async editSecureStatisticsForm(data: SecureStatisticsEditSaveData, publicationStrategy: 'secureAttachment' | 'externalLink' = 'secureAttachment')
  {
    await this.editSecureStatisticsPageURLCheck();
    await this.editSecureStatisticsTitle(data.SecureStatisticsTitle);
    await this.createPages.enterRevisionLogMessage(data.revisionLogMessage);
    //await this.selectPublicationSeries(data.publicationSeries);
    await this.selectStatistics(data.statistics);
    await this.selectResearch(data.research);
    await this.selectPublicationTypes(data.publicationTypes);
    await this.editPublishedDate(data.publishedDate);
    await this.editSecureStatisticsSummary(data.SecureStatisticsSummary);
    await this.ckeditor.enterCKEditorBody(data.SecureStatisticsBody);


    const removeSecureAttachmentButton = this.page.locator(
      'input[id*="edit-field-secure-attachment-selection-0-remove-button"]'
    );
    if (await removeSecureAttachmentButton.count() > 0)
    {
      await expect(removeSecureAttachmentButton).toBeEnabled();
      await removeSecureAttachmentButton.click();
      await expect(removeSecureAttachmentButton).toHaveCount(0);
    }

    if (data.existingSecureAttachmentName)
    {
      await this.uploadMediaHelper.selectExistingSecureAttachmentFromLibrary(data.existingSecureAttachmentName);
    }
    else if (publicationStrategy === 'externalLink')
    {
      const externalURL = data.externalPublicationURL;
      const linkText = data.externalPublicationLinkText;
      if (externalURL === undefined || linkText === undefined)
      {
        throw new Error('External link strategy requires a publication URL and link text.');
      }

      await this.editExternalPublicationURL(externalURL);
      await this.editExternalPublicationLinkText(linkText);
    }
    else
    {
      await this.uploadMediaHelper.uploadSecureAttachmentWorkflow({
        original: false,
        edited: true
      });
    }
  }

    // fill in publication form elements with external link using external link strategy
    async editExternalLinkSecureStatisticsForm(data: SecureStatisticsEditSaveData)
    {
      await this.editSecureStatisticsForm(data, 'externalLink');
    }
}
