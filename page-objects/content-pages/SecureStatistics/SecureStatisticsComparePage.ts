import { Locator, Page, expect } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';

export class SecureStatisticsComparePage
{
  private readonly testSteps: TestSteps;

  constructor(
    private readonly page: Page,
    private testSetUpData: typeof TestSetUpData,
    private testData: typeof TestData
  )
  {
    this.testSteps = new TestSteps();
  }

  // -------------------- URL CHECK --------------------

  async secureMarketNodeURLCheck()
  {
    const escapeRegex = (value: string) => value.trim().replace(/\s*-\s*/g, '-').replace(/\s+/g, '-').toLowerCase();
    await this.testSteps.LogInfo(`Verifying URL is "${this.testSetUpData.urlForTest.url}/publications/${this.testSetUpData.contentTitleforTest.contentTitle}"`);
    await expect(this.page).toHaveURL(
      new RegExp(this.testSetUpData.urlForTest.url + `/publications/${escapeRegex(this.testSetUpData.contentTitleforTest.contentTitle)}$`)
    );
  }

  // -------------------- Verify Secure Market comparison --------------------

  async verifyCompareSecureMarket()
  {
    const secureMarket = this.testData.SecureMarket;
    const statistics = this.testData.Publication.statistics[this.testData.Publication.statistics.length - 1];
    const statisticsEdited = this.testData.Publication.statisticsEdited[this.testData.Publication.statisticsEdited.length - 1];
    const research = this.testData.Publication.research[this.testData.Publication.research.length - 1];
    const researchEdited = this.testData.Publication.researchEdited[this.testData.Publication.researchEdited.length - 1];
    const media = this.testData.Media;
    const formatDate = (date: string) => new Date(`${date}T00:00:00`).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    });

    //-------------------- TITLE --------------------
    const title = this.page.locator('//h2//a//span');
    await this.testSteps.LogInfo('Verifying "New" text has been removed from Title');
    await expect(title.locator('del')).toHaveText('New');

    await this.testSteps.LogInfo('Verifying "Edited" text has been added to Title');
    await expect(title.locator('ins')).toHaveText('Edited');

    //-------------------- DATE PUBLISHED --------------------
    const publishedDate = this.page.locator('//span[contains(text(),"Date published:")]//following-sibling::span');
    await this.testSteps.LogInfo(`Verifying date published "${formatDate(secureMarket.publishedDate)}" has been removed`);
    await expect(publishedDate.locator('del')).toHaveText(formatDate(secureMarket.publishedDate));

    await this.testSteps.LogInfo(`Verifying date published "${formatDate(secureMarket.publishedDateEdited)}" has been added`);
    await expect(publishedDate.locator('ins')).toHaveText(formatDate(secureMarket.publishedDateEdited));

    //-------------------- STATISTICS --------------------
    const pageContent = this.page.locator('body');
    await expect(this.page.getByText('Statistics:', { exact: true })).toBeVisible();
    await this.testSteps.LogInfo(`Verifying "${statistics}" has been removed from Statistics`);
    await expect(pageContent.locator('del').filter({ hasText: statistics })).toBeVisible();

    await this.testSteps.LogInfo(`Verifying "${statisticsEdited}" has been added to Statistics`);
    await expect(pageContent.locator('ins').filter({ hasText: statisticsEdited })).toBeVisible();

    //-------------------- RESEARCH AND SUPPORT --------------------
    await expect(this.page.getByText('Research and support:', { exact: true })).toBeVisible();
    await this.testSteps.LogInfo(`Verifying "${research}" has been removed from Research and support`);
    await expect(pageContent.locator('del').filter({ hasText: research })).toBeVisible();

    await this.testSteps.LogInfo(`Verifying "${researchEdited}" has been added to Research and support`);
    await expect(pageContent.locator('ins').filter({ hasText: researchEdited })).toBeVisible();

    //-------------------- SUMMARY --------------------
    const summary = this.page.locator('p.field-summary');
    await this.testSteps.LogInfo('Verifying "new" text has been removed from Summary');
    await expect(summary.locator('del')).toHaveText('new');

    await this.testSteps.LogInfo('Verifying "edited" text has been added to Summary');
    await expect(summary.locator('ins')).toHaveText('edited');

    //-------------------- BODY --------------------
    const body = this.page.locator('p').filter({ hasText: 'Secure Market body' });
    await this.testSteps.LogInfo('Verifying "new" text has been removed from Body');
    await expect(body.locator('del')).toHaveText('new');

    await this.testSteps.LogInfo('Verifying "edited" text has been added to Body');
    await expect(body.locator('ins')).toHaveText('edited');

    //-------------------- DOCUMENTS --------------------
    const oldDocument = this.page.locator('del a').filter({ hasText: media.secureAttachmentName });
    const editedDocument = this.page.locator('ins a').filter({ hasText: media.secureAttachmentNameEdited });
    await this.testSteps.LogInfo(`Verifying "${media.secureAttachmentName}" document has been removed`);
    await expect(oldDocument).toBeVisible();

    await this.testSteps.LogInfo(`Verifying "${media.secureAttachmentNameEdited}" document has been added`);
    await expect(editedDocument).toBeVisible();

    //-------------------- PUBLICATION TYPE --------------------
    const originalType = secureMarket.publicationTypes[0];
    const editedType = secureMarket.publicationTypesEdited[0];
    await expect(this.page.getByText('Type:', { exact: true })).toBeVisible();
    await this.testSteps.LogInfo(`Verifying "${originalType}" has been removed from Type`);
    await expect(pageContent.locator('del').filter({ hasText: originalType })).toBeVisible();

    await this.testSteps.LogInfo(`Verifying "${editedType}" has been added to Type`);
    await expect(pageContent.locator('ins').filter({ hasText: editedType })).toBeVisible();

    await this.testSteps.LogInfo('Verifying Help viewing documents link');
    await expect(this.page.getByRole('link', {
      name: 'Help viewing documents', exact: true
    })).toBeVisible();
  }
}
