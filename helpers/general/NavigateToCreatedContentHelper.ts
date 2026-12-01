import { expect, Page } from '@playwright/test';
import { BasePage } from '@poms/base-pages/BasePage';
import { UserPage } from '@poms/base-pages/UserPage';
import { ContentPage } from '@poms/base-pages/ContentPage';
import { ModerationSideBar } from '@poms/base-pages/ModerationSideBar';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { TestSetUpData, TestData } from '../../test-data/TestDataObject';
import { BooksHelper } from '@poms/content-pages/Article/ArticleCreatePage';

export interface ContentState
{
    active: boolean;
    deleted: boolean;
};

export class NavigateToCreatedContentHelper
{
    // pages
    private readonly userPage: UserPage;
    private readonly basePage: BasePage;
    private readonly contentPage: ContentPage;
    private readonly moderationSideBar: ModerationSideBar;
    private readonly testSteps: TestSteps;

    // constructor
    constructor(
        private readonly page: Page,
        private readonly testSetUpData: typeof TestSetUpData,
        private readonly testData: typeof TestData
    )
    {
        // imported pages
        this.userPage = new UserPage(page, testSetUpData);
        this.basePage = new BasePage(page, testSetUpData);
        this.contentPage = new ContentPage(page, testSetUpData);
        this.moderationSideBar = new ModerationSideBar(page, testSetUpData, testData);
        this.testSteps = new TestSteps();
    }

    // navigation method
    async navigateToCreatedContent(options: ContentState)
    {

        await this.basePage.clickContentLink();
        await this.contentPage.contentPageURLCheck();
        await this.contentPage.enterContentNameToReturnTo(this.testSetUpData.contentTitleforTest.contentTitle);
        await this.contentPage.clickFilterButton();

        if (options.active)
        {
            await this.contentPage.clickTargetContentLink(this.testSetUpData.contentTitleforTest.contentTitle);
            // Ensure user is on correct page when clicking on Content link
            await this.testSteps.LogInfo(`Ensuring user is on "${this.testSetUpData.contentTitleforTest.contentTitle}" after clicking link on Content Page`);

            // Consultation title is different as it has a span to indicate the state e.g OPEN CONSULTATION -
            // so we check both the contains and normalised-space conditions in one xpath
            await expect(this.page.getByRole('heading', { level: 1 }))
                .toContainText(this.testSetUpData.contentTitleforTest.contentTitle);
        }

        if (options.deleted)
        {
            await this.contentPage.confirmContentDoesNotExist(this.testSetUpData.contentTitleforTest.contentTitle);
        }
    }



    async navigateToCreatedBook(options: ContentState, bookOptions: BooksHelper)
    {
        const bookTitleMap: Record<keyof BooksHelper, string> = {
            Book: this.testData.Books.BookTitle,
            Chapter1: this.testData.Books.Chapter1Title,
            Chapter2: this.testData.Books.Chapter2Title,
            Paragraph1: this.testData.Books.Paragraph1Title,
            Paragraph2: this.testData.Books.Paragraph2Title,
            Glossery1: this.testData.Books.Glossery1Title,
            Glossery2: this.testData.Books.Glossery2Title,
        };

        const orderedKeys: Array<keyof BooksHelper> = ['Book', 'Chapter1', 'Paragraph1', 'Glossery1', 'Chapter2', 'Paragraph2', 'Glossery2'];

        for (const key of orderedKeys)
        {
            if (bookOptions[key] !== true) continue;

            const titleToUse = bookTitleMap[key];

            await this.basePage.clickContentLink();
            await this.contentPage.contentPageURLCheck();
            await this.contentPage.enterContentNameToReturnTo(titleToUse);
            await this.contentPage.clickFilterButton();

            if (options.active)
            {
                await this.contentPage.clickTargetContentLink(titleToUse);
                await this.testSteps.LogInfo(`Ensuring user is on "${titleToUse}" after clicking link on Content Page`);

                // Consultation title is different as it has a span to indicate the state e.g OPEN CONSULTATION -
                // so we check both the contains and normalised-space conditions in one xpath
                await expect(this.page.locator(`//h1[contains(text(), "${titleToUse}") or text()[normalize-space(.)="${titleToUse}"]]`)).toBeVisible();
            }

            if (options.deleted)
            {
                await this.contentPage.confirmContentDoesNotExist(titleToUse);
            }

        }
    }

    // navigation method
    async navigateToFeatureContentCampaigns()
    {
        // try catch as sometimes the toolbar burger button needs clicked to display the content link
        try
        {
            await this.testSteps.LogInfo('Attempting to hover over content link');
            // constant poll for 2 seconds to check for link
            await this.basePage.contentLink.waitFor({ state: 'visible', timeout: 2000 });
            // click link
            await this.basePage.contentLink.hover();
        }
        catch
        {
            await this.testSteps.LogInfo('Clicking admin tool bar link to change nav view');
            // if timeout fails above click on toolbar burger button
            await this.basePage.adminToolbar.click();
            // then click content link
            await this.testSteps.LogInfo('Clicking content link');
            await this.basePage.contentLink.hover();
        }

        await this.page.getByRole('link', { name: 'Featured Content Campaigns' }).first().click();
    }

   async NavigateToAllowForModerationFeatureContentCampaigns()
    {
        await this.navigateToFeatureContentCampaigns();
        await this.page.getByRole('link', { name: 'Latest version' }).first().click();
    }

    // navigation method
    async navigateToFeatureContentDocuments()
    {
        // try catch as sometimes the toolbar burger button needs clicked to display the content link
        try
        {
            await this.testSteps.LogInfo('Attempting to hover over content link');
            // constant poll for 2 seconds to check for link
            await this.basePage.contentLink.waitFor({ state: 'visible', timeout: 2000 });
            // click link
            await this.basePage.contentLink.hover();
        }
        catch
        {
            await this.testSteps.LogInfo('Clicking admin tool bar link to change nav view');
            // if timeout fails above click on toolbar burger button
            await this.basePage.adminToolbar.click();
            // then click content link
            await this.testSteps.LogInfo('Clicking content link');
            await this.basePage.contentLink.hover();
        }

        await this.page.getByRole('link', { name: 'Featured Content Documents' }).first().click();
    }

    async NavigateToAllowForModerationFeatureContentDocuments()
    {
        await this.navigateToFeatureContentDocuments();
        await this.page.getByRole('link', { name: 'Latest version' }).first().click();
    }


    async navigateToFeatureContentNews()
    {
        await this.basePage.clickContentLink();
        await this.contentPage.contentPageURLCheck();
        await this.contentPage.enterContentNameToReturnTo("Featured Content Homepage News");
        await this.contentPage.clickFilterButton();


        await this.contentPage.clickTargetContentLink("Featured Content Homepage News");
        // Ensure user is on correct page when clicking on Content link
        await this.testSteps.LogInfo(`Ensuring user is on "Featured Content Homepage News" after clicking link on Content Page`);

        // Consultation title is different as it has a span to indicate the state e.g OPEN CONSULTATION -
        // so we check both the contains and normalised-space conditions in one xpath
        await expect(this.page.getByRole('heading', { level: 1 }))
            .toContainText("Featured Content Homepage News");


        // click edit content
        await this.moderationSideBar.openModerationSideBar();
        await this.moderationSideBar.clickEditContentButton();
    }

    async NavigateToAllowForModerationFeatureContentNews()
    {
        await this.navigateToFeatureContentNews();
        await this.page.getByRole('link', { name: 'Latest version' }).first().click();

    }
}
