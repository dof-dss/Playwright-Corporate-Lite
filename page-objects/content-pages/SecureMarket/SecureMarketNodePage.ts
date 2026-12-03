import { Page, Locator } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { expect } from '@playwright/test';
import { CreatePages } from '../../base-pages/CreatePages';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';

export class SecureMarketNodePage
{
    // logging
    private readonly testSteps: TestSteps;

    // constructor
    constructor(
        private readonly page: Page,
        // isolated instances of test data 
        private testSetUpData: typeof TestSetUpData,
        private testData: typeof TestData
    )
    {
        // logging isolated instance
        this.testSteps = new TestSteps();
    }

    // -------------------- URL CHECK --------------------

    // check url after saving create application
    async secureMarketNodeURLCheck()
    {
        // escapeRegex removes all white space and replaces with '-', where '-' already exists and surrounded by 
        // white space it will just remove surrounding white space and converts all characters to lower case.
        const escapeRegex = (value: string) => value.trim().replace(/\s*-\s*/g, '-').replace(/\s+/g, '-').toLowerCase();

        await this.testSteps.LogInfo(`Verifying URL path is /services/${escapeRegex(this.testSetUpData.contentTitleforTest.contentTitle)} with optional -suffix and optional trailing path, or is /node/.+`);
        await expect(this.page).toHaveURL(
            new RegExp(`(?:${this.testSetUpData.urlForTest.url}/publications/${escapeRegex(this.testSetUpData.contentTitleforTest.contentTitle)}(?:-[^/]+)?(?:/.*)?$)|(?:/node/.+)`)
        );
    }

    // -------------------- Verify Application methods --------------------

    //verify application method
    async verifySecureMarket()
    {
        const secureMarket = this.testData.SecureMarket;
        const statistics = this.testData.Publication.statistics[this.testData.Publication.statistics.length - 1];
        const research = this.testData.Publication.research[this.testData.Publication.research.length - 1];
        const attachmentName = this.testData.Media.secureAttachmentName;
        const publishedDateText = new Date(`${secureMarket.publishedDate}T00:00:00`).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });

        await this.testSteps.LogInfo(`Verifying title "${secureMarket.title}" is visible`);
        const title = this.page.getByRole('heading', { level: 1 });
        await expect(title).toBeVisible();
        await expect(title).toHaveText(secureMarket.title);

        await this.testSteps.LogInfo(`Verifying Date published "${publishedDateText}"`);
        await expect(this.page.getByText('Date published:', { exact: true })).toBeVisible();
        const publishedDate = this.page.locator('//span[contains(text(),"Date published:")]//following-sibling::span/time');
        await expect(publishedDate).toBeVisible();
        await expect(publishedDate).toHaveText(publishedDateText);

        await this.testSteps.LogInfo(`Verifying Statistics "${statistics}"`);
        await expect(this.page.getByText('Statistics:', { exact: true })).toBeVisible();
        await expect(this.page.getByRole('link', { name: statistics, exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Research and support "${research}"`);
        await expect(this.page.getByText('Research and support:', { exact: true })).toBeVisible();
        await expect(this.page.getByRole('link', { name: research, exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Summary "${secureMarket.summary}"`);
        await expect(this.page.getByText(secureMarket.summary, { exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Body "${secureMarket.body}"`);
        await expect(this.page.getByText(secureMarket.body, { exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Documents and attachment "${attachmentName}"`);
        await expect(this.page.getByRole('heading', { name: 'Documents', exact: true })).toBeVisible();
        const attachmentLink = this.page.locator('a.file-link.file--ico__pdf').filter({ hasText: attachmentName });
        await expect(attachmentLink).toBeVisible();

        await this.testSteps.LogInfo('Verifying PDF format and file size');
        const attachmentMetadata = attachmentLink.locator('span.meta');
        await expect(attachmentMetadata).toBeVisible();
        await expect(attachmentMetadata).toHaveText(/^Adobe PDF \(\d+(?:\.\d+)? KB\)$/);

        await this.testSteps.LogInfo('Verifying Help viewing documents link');
        await expect(this.page.getByRole('link', { name: 'Help viewing documents', exact: true })).toBeVisible();
    }

    //verify edited application method
    async verifyEditedSecureMarket()
    {
        const secureMarket = this.testData.SecureMarket;
        const statistics = this.testData.Publication.statisticsEdited[this.testData.Publication.statisticsEdited.length - 1];
        const research = this.testData.Publication.researchEdited[this.testData.Publication.researchEdited.length - 1];
        const attachmentName = this.testData.Media.secureAttachmentNameEdited;
        const publishedDateText = new Date(`${secureMarket.publishedDateEdited}T00:00:00`).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });

        await this.testSteps.LogInfo(`Verifying title "${secureMarket.titleEdited}" is visible`);
        const title = this.page.getByRole('heading', { level: 1 });
        await expect(title).toBeVisible();
        await expect(title).toHaveText(secureMarket.titleEdited);

        await this.testSteps.LogInfo(`Verifying Date published "${publishedDateText}"`);
        await expect(this.page.getByText('Date published:', { exact: true })).toBeVisible();
        const publishedDate = this.page.locator('//span[contains(text(),"Date published:")]//following-sibling::span/time');
        await expect(publishedDate).toBeVisible();
        await expect(publishedDate).toHaveText(publishedDateText);

        await this.testSteps.LogInfo(`Verifying Statistics "${statistics}"`);
        await expect(this.page.getByText('Statistics:', { exact: true })).toBeVisible();
        await expect(this.page.getByRole('link', { name: statistics, exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Research and support "${research}"`);
        await expect(this.page.getByText('Research and support:', { exact: true })).toBeVisible();
        await expect(this.page.getByRole('link', { name: research, exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Summary "${secureMarket.summaryEdited}"`);
        await expect(this.page.getByText(secureMarket.summaryEdited, { exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Body "${secureMarket.bodyEdited}"`);
        await expect(this.page.getByText(secureMarket.bodyEdited, { exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Documents and attachment "${attachmentName}"`);
        await expect(this.page.getByRole('heading', { name: 'Documents', exact: true })).toBeVisible();
        const attachmentLink = this.page.locator('a.file-link.file--ico__pdf').filter({ hasText: attachmentName });
        await expect(attachmentLink).toBeVisible();

        await this.testSteps.LogInfo('Verifying PDF format and file size');
        const attachmentMetadata = attachmentLink.locator('span.meta');
        await expect(attachmentMetadata).toBeVisible();
        await expect(attachmentMetadata).toHaveText(/^Adobe PDF \(\d+(?:\.\d+)? KB\)$/);

        await this.testSteps.LogInfo('Verifying Help viewing documents link');
        await expect(this.page.getByRole('link', { name: 'Help viewing documents', exact: true })).toBeVisible();
    }

     //verify publication method
        async verifyExternalLinkSecureMarket()
        {
           const secureMarket = this.testData.SecureMarket;
        const statistics = this.testData.Publication.statistics[this.testData.Publication.statistics.length - 1];
        const research = this.testData.Publication.research[this.testData.Publication.research.length - 1];
        const attachmentName = this.testData.Media.secureAttachmentName;
        const publishedDateText = new Date(`${secureMarket.publishedDate}T00:00:00`).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });

        await this.testSteps.LogInfo(`Verifying title "${secureMarket.title}" is visible`);
        const title = this.page.getByRole('heading', { level: 1 });
        await expect(title).toBeVisible();
        await expect(title).toHaveText(secureMarket.title);

        await this.testSteps.LogInfo(`Verifying Date published "${publishedDateText}"`);
        await expect(this.page.getByText('Date published:', { exact: true })).toBeVisible();
        const publishedDate = this.page.locator('//span[contains(text(),"Date published:")]//following-sibling::span/time');
        await expect(publishedDate).toBeVisible();
        await expect(publishedDate).toHaveText(publishedDateText);

        await this.testSteps.LogInfo(`Verifying Statistics "${statistics}"`);
        await expect(this.page.getByText('Statistics:', { exact: true })).toBeVisible();
        await expect(this.page.getByRole('link', { name: statistics, exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Research and support "${research}"`);
        await expect(this.page.getByText('Research and support:', { exact: true })).toBeVisible();
        await expect(this.page.getByRole('link', { name: research, exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Summary "${secureMarket.summary}"`);
        await expect(this.page.getByText(secureMarket.summary, { exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Body "${secureMarket.body}"`);
        await expect(this.page.getByText(secureMarket.body, { exact: true })).toBeVisible();
    
            // external link verification
            // Start waiting for the new tab before the click
            const pagePromise = this.page.context().waitForEvent('page');
            // click application link text
            await this.testSteps.LogInfo(`Clicking Link "${this.testData.Publication.linkTextPubllication}"`);
            await this.page.getByRole('link', { name: this.testData.Publication.linkTextPubllication }).click();
            // Wait for the new page object to be ready
            const newTab = await pagePromise;
            // verify link by checking url of new page 
            await this.testSteps.LogInfo(`Verifying URL "${this.testData.Publication.externalPublication}"`);
            await expect(newTab).toHaveURL(this.testData.Publication.externalPublication);
            // close new tab
            await this.testSteps.LogInfo('Closing new tab, navigated back to previous page ');
            await newTab.close();
        }
    
    
        //verify edited publication method
        async verifyEditedExternalLinkSecureMarket()
        {
            const secureMarket = this.testData.SecureMarket;
        const statistics = this.testData.Publication.statisticsEdited[this.testData.Publication.statisticsEdited.length - 1];
        const research = this.testData.Publication.researchEdited[this.testData.Publication.researchEdited.length - 1];
        const attachmentName = this.testData.Media.secureAttachmentNameEdited;
        const publishedDateText = new Date(`${secureMarket.publishedDateEdited}T00:00:00`).toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'long',
            year: 'numeric'
        });

        await this.testSteps.LogInfo(`Verifying title "${secureMarket.titleEdited}" is visible`);
        const title = this.page.getByRole('heading', { level: 1 });
        await expect(title).toBeVisible();
        await expect(title).toHaveText(secureMarket.titleEdited);

        await this.testSteps.LogInfo(`Verifying Date published "${publishedDateText}"`);
        await expect(this.page.getByText('Date published:', { exact: true })).toBeVisible();
        const publishedDate = this.page.locator('//span[contains(text(),"Date published:")]//following-sibling::span/time');
        await expect(publishedDate).toBeVisible();
        await expect(publishedDate).toHaveText(publishedDateText);

        await this.testSteps.LogInfo(`Verifying Statistics "${statistics}"`);
        await expect(this.page.getByText('Statistics:', { exact: true })).toBeVisible();
        await expect(this.page.getByRole('link', { name: statistics, exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Research and support "${research}"`);
        await expect(this.page.getByText('Research and support:', { exact: true })).toBeVisible();
        await expect(this.page.getByRole('link', { name: research, exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Summary "${secureMarket.summaryEdited}"`);
        await expect(this.page.getByText(secureMarket.summaryEdited, { exact: true })).toBeVisible();

        await this.testSteps.LogInfo(`Verifying Body "${secureMarket.bodyEdited}"`);
        await expect(this.page.getByText(secureMarket.bodyEdited, { exact: true })).toBeVisible();
    
            // external link verification
            // Start waiting for the new tab before the click
            const pagePromise = this.page.context().waitForEvent('page');
            // click application link text
            await this.testSteps.LogInfo(`Clicking Link "${this.testData.Publication.linkTextPubllicationEdited}"`);
            await this.page.getByRole('link', { name: this.testData.Publication.linkTextPubllicationEdited }).click();
            // Wait for the new page object to be ready
            const newTab = await pagePromise;
            // verify link by checking url of new page 
            await this.testSteps.LogInfo(`Verifying URL "${this.testData.Publication.externalPublicationEdited}"`);
            await expect(newTab).toHaveURL(this.testData.Publication.externalPublicationEdited);
            // close new tab
            await this.testSteps.LogInfo('Closing new tab, navigated back to previous page ');
            await newTab.close();
        }
}