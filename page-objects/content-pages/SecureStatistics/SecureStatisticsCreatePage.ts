import { Page, Locator, expect } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { CKEditor } from '../../base-pages/CKEditor';
import { CreatePages } from '../../base-pages/CreatePages';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';
import { UploadMediaHelper } from '@helpers/general/UploadMediaHelper';

export interface SecureStatisticsSaveData
{
  SecureStatisticsTitle: string;
  revisionLogMessage: string;
  SecureStatisticsSummary: string;
  SecureStatisticsBody: string;
  publishedDate: string;
  publicationSeries: string;
  publicationTypes: string[];
  statistics: string[];
  research: string[];
  externalPublicationURL?: string;
  externalPublicationLinkText: string;
  existingSecureAttachmentName?: string;
}

export class SecureStatisticsCreatePage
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

  // error messages
  private readonly titleFieldIsRequired: Locator;
  private readonly publishedDateFieldIsRequired: Locator;
  private readonly publicationTypesFieldIsRequired: Locator;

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

    this.titleFieldIsRequired = page.getByText('Title field is required.');
    this.publishedDateFieldIsRequired = page.getByText('Published date field is required.');
    this.publicationTypesFieldIsRequired = page.getByText('Type field is required.');
  }

  // ------------------------ asserts ------------------------

  async createSecureStatisticsPageURLCheck()
  {
    await this.testSteps.LogInfo(`Verifying URL is "${this.testSetUpData.urlForTest.url}/node/add/secure_statistics"`);
    await expect(this.page).toHaveURL(`${this.testSetUpData.urlForTest.url}/node/add/secure_statistics`);
  }

  async returnFromPreviewSecureStatisticsPageURLCheck()
  {
    await this.testSteps.LogInfo(`Verifying URL is "${this.testSetUpData.urlForTest.url}/node/add/secure_statistics\\?uuid"`);
    await expect(this.page).toHaveURL(new RegExp(`${this.testSetUpData.urlForTest.url}/node/add/secure_statistics\\?uuid`));
  }

  // ------------------------ filling secure market form ------------------------

  async enterSecureStatisticsTitle(SecureStatisticsTitle: string)
  {
    await this.testSteps.LogInfo(`Entering "${SecureStatisticsTitle}" into the Title field`);
    await this.SecureStatisticsTitleField.fill(SecureStatisticsTitle);
  }

  async enterSecureStatisticsSummary(SecureStatisticsSummary: string)
  {
    await this.testSteps.LogInfo(`Entering "${SecureStatisticsSummary}" into the Summary field`);
    await this.SecureStatisticsSummaryField.fill(SecureStatisticsSummary);
  }

  async enterPublishedDate(publishedDate: string)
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

    await this.page.locator('#edit_field_publication_type_chosen').getByRole('textbox').click();
    await this.page.locator('#edit_field_publication_type_chosen').getByRole('textbox').pressSequentially(`${publicationTypes.join(', ')}`);
    
    
    await this.page.locator('#edit_field_publication_type_chosen .chosen-results').getByText(publicationTypes.join(', '), { exact: true }).click();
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

  async enterExternalPublicationURL(url: string)
  {
    await this.testSteps.LogInfo(`Entering "${url}" into the External publication URL field`);
    await this.externalPublicationURLField.fill(url);
  }

  async enterExternalPublicationLinkText(linkText: string)
  {
    await this.testSteps.LogInfo(`Entering "${linkText}" into the External publication Link text field`);
    await this.externalPublicationLinkTextField.fill(linkText);
  }

  // ------------------------ actions related to secure market creation ------------------------

  async mandatoryFieldCheck()
  {
    await this.testSteps.LogInfo('Performing mandatory field check');
    await this.createPages.clickSaveButton();
    await expect(this.titleFieldIsRequired).toBeVisible();
    await expect(this.publishedDateFieldIsRequired).toBeVisible();
    await expect(this.publicationTypesFieldIsRequired).toBeVisible();
  }

  async fillSecureStatisticsForm(data: SecureStatisticsSaveData, publicationStrategy: 'secureAttachment' | 'externalLink' = 'secureAttachment')
  {
    await this.createSecureStatisticsPageURLCheck();
    await this.enterSecureStatisticsTitle(data.SecureStatisticsTitle);
    await this.createPages.enterRevisionLogMessage(data.revisionLogMessage);
    //await this.selectPublicationSeries(data.publicationSeries);
    await this.selectStatistics(data.statistics);
    await this.selectResearch(data.research);
    await this.selectPublicationTypes(data.publicationTypes);
    await this.enterPublishedDate(data.publishedDate);
    await this.enterSecureStatisticsSummary(data.SecureStatisticsSummary);
    await this.ckeditor.enterCKEditorBody(data.SecureStatisticsBody);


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

      await this.enterExternalPublicationURL(externalURL);
      await this.enterExternalPublicationLinkText(linkText);
    }
    else
    {
      await this.uploadMediaHelper.uploadSecureAttachmentWorkflow({
        original: true,
        edited: false
      });
    }
  }

    // fill in publication form elements with external link using external link strategy
    async fillExternalLinkSecureStatisticsForm(data: SecureStatisticsSaveData)
    {
      await this.fillSecureStatisticsForm(data, 'externalLink');
    }
}
