import { Page, Locator } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { expect } from '@playwright/test';
import { BasePage } from '@poms/base-pages/BasePage';
import { HomePage } from '@poms/anon-pages/HomePage';
import { TestSetUpData, TestData, galleryImageDetails } from '../../test-data/TestDataObject';
import { NewsFacetPage } from '@poms/anon-pages/NewsFacetPage';
import { ConsultationFacetPage } from '@poms/anon-pages/ConsultationFacetPage';
import { PublicationFacetPage } from '@poms/anon-pages/PublicationFacetPage';
import { SearchPage } from '@poms/anon-pages/SearchPage';
import { VerificationHelper } from './VerificationHelper';
import { AlertFacetPage } from '@poms/anon-pages/AlertFacetPage';

export interface ContentEdited
{
    edited: boolean;
};

export class AnonymousHelper
{
    // logging
    private readonly testSteps: TestSteps;

    //pages
    private readonly basePage: BasePage;
    private readonly homePage: HomePage;
    private readonly consultationFacetPage: ConsultationFacetPage;
    private readonly newsFacetPage: NewsFacetPage;
    private readonly publicationFacetPage: PublicationFacetPage;
    private readonly searchPage: SearchPage;
    private readonly verificationHelper: VerificationHelper;
    private readonly alertFacetPage: AlertFacetPage;

    constructor(
        private page: Page,
        // isolated test data
        private testSetUpData: typeof TestSetUpData,
        private testData: typeof TestData
    ) 
    {
        // logging isolated instance
        this.testSteps = new TestSteps();

        // pages
        this.basePage = new BasePage(this.page, this.testSetUpData);
        this.homePage = new HomePage(this.page, this.testData, this.testSetUpData);
        this.consultationFacetPage = new ConsultationFacetPage(this.page, this.testSetUpData, this.testData);
        this.newsFacetPage = new NewsFacetPage(this.page, this.testSetUpData, this.testData);
        this.publicationFacetPage = new PublicationFacetPage(this.page, this.testSetUpData, this.testData);
        this.searchPage = new SearchPage(this.page, this.testSetUpData);
        this.verificationHelper = new VerificationHelper(this.page, this.testSetUpData, this.testData);
        this.alertFacetPage = new AlertFacetPage(this.page, this.testSetUpData, this.testData);
    }

    //  dynamic search resltu locator 
    private getSearchResults(title: string): Locator
    {
        return this.page.getByRole('heading', { name: title, level: 3 });
    }

    async clickSeeAllContactsInTopic()
    {
        const seeAllContactsLink = this.page.getByRole('link', { name: 'See all contacts in this topic', exact: true });
        if (await seeAllContactsLink.count() > 0)
        {
            await this.testSteps.LogInfo('Clicking "See all contacts in this topic"');
            await seeAllContactsLink.click();
        }
        else
        {
            await this.testSteps.LogInfo('See all contacts is not available - No contacts available');
        }
    }

    // setting correct node page to use for verification of published content used by searchAsAnon and searchFacetsAsAnon methods 
    async verifyNodePageForSearch(editedStatus: boolean)
    {
        const searchResults = this.getSearchResults(this.testSetUpData.contentTitleforTest.contentTitle);

        await expect(searchResults).toBeVisible();
        await this.testSteps.LogInfo('Clicking search result to verify content - "' + this.testSetUpData.contentTitleforTest.contentTitle + '"');
        await searchResults.click();


        await this.verificationHelper.verifyChosenContent({
            edited: editedStatus
        });

    }

    async searchAsAnon({ edited }: ContentEdited)
    {
        await this.basePage.logOut();
        await this.homePage.homePageURLCheck();
        await this.homePage.enterContentTitleInSearch(this.testSetUpData.contentTitleforTest.contentTitle);
        await this.homePage.clickSearchButton();

        // url check on search page
        await this.searchPage.searchPageURLCheck();

        // wait 5 seconds and refresh page
        await this.page.waitForTimeout(2000);
        await this.page.reload();

        // count exact results for created content
        const searchResults = this.getSearchResults(this.testSetUpData.contentTitleforTest.contentTitle);
        const searchCount = await searchResults.count();

        if (searchCount > 0 && this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published)
        {
            // Content is found in search and is in a published state so verify content 
            await this.verifyNodePageForSearch(edited);
        }

        if (searchCount === 0 && this.testSetUpData.moderationStateForTest.moderationState !== this.testSetUpData.validModerationStates.published)
        {
            // content is not found in search results as it is not in a published state
            await this.testSteps.LogInfo('Unpublished content does NOT appear is search results as expected - "' + this.testSetUpData.contentTitleforTest.contentTitle + '"');
        }

        if (searchCount > 0 && this.testSetUpData.moderationStateForTest.moderationState !== this.testSetUpData.validModerationStates.published)
        {
            // content is found in search results and it shouldnt be as it is published
            await this.testSteps.LogInfo('Unpublished content DOES appear is search results when it should NOT - "' + this.testSetUpData.contentTitleforTest.contentTitle + '"');
        }

        if (searchCount === 0 && this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published)
        {
            // content is not found in search results but it should be as it is published solr search may need refreshed 
            // try to remove last char from title and search again to refresh cache if still not found catch fail 
            await this.testSteps.LogInfo('Published content has NOT appeared in search results when it SHOULD - "' + this.testSetUpData.contentTitleforTest.contentTitle + '"');
            try
            {
                // wait 5 seconds and refresh page
                await this.testSteps.LogInfo('Wating 5 seconds');
                await this.page.waitForTimeout(5000);
                await this.testSteps.LogInfo('Reloading page');
                await this.page.reload();

                // remove last char from title
                const updatedTitle = this.testSetUpData.contentTitleforTest.contentTitle.slice(0, -1);
                // seatch again with new title
                await this.testSteps.LogInfo('Performing second search having removed final character from title to refresh solar cache - "' + updatedTitle + '"');
                await this.searchPage.enterContentTitleInSearch(updatedTitle);
                await this.testSteps.LogInfo('Clicking search Button');
                await this.searchPage.clickSearchButton();

                // Content is found in search and is in a published state so verify content 
                await this.testSteps.LogInfo('Attempting to verify content');
                await this.verifyNodePageForSearch(edited);
            }
            catch
            {
                await this.testSteps.LogInfo(`Search failed could NOT find - "${this.testSetUpData.contentTitleforTest.contentTitle}"`);
                throw new Error(`${this.testSetUpData.contentTitleforTest.contentTitle} - Test has failed - content IS NOT displayed in search results and should be (content is published)`);
            }
        }


        if (this.testSetUpData.contentTypeforTest.contentType === this.testSetUpData.validContentTypeList.alert)
        {
            await this.VerifyAlertAsAnon({ edited });
        }

        if (this.testSetUpData.contentTypeforTest.contentType === this.testSetUpData.validContentTypeList.article
            && this.testSetUpData.urlForTest.url === this.testSetUpData.validTestURLList.afbi_url
        )
        {
            await this.VerifyArticleAsAnon({ edited });
        }


        if (this.testSetUpData.contentTypeforTest.contentType === this.testSetUpData.validContentTypeList.article
            && this.testSetUpData.urlForTest.url === this.testSetUpData.validTestURLList.etini_url
        )
        {
            await this.VerifyArticleAsAnonETINI();
        }

        if (this.testSetUpData.contentTypeforTest.contentType === this.testSetUpData.validContentTypeList.article
            && this.testSetUpData.urlForTest.url === this.testSetUpData.validTestURLList.hse_url
        )
        {
            await this.VerifyArticleAsAnonHSE();
        }

        if (this.testSetUpData.contentTypeforTest.contentType === this.testSetUpData.validContentTypeList.consultation)
        {
            await this.searchConsultationFacetsAsAnon(edited);
        }

        if (this.testSetUpData.contentTypeforTest.contentType === this.testSetUpData.validContentTypeList.contact)
        {
            await this.VerifyContactAsAnon({ edited });
        }

        if (this.testSetUpData.contentTypeforTest.contentType === this.testSetUpData.validContentTypeList.news)
        {
            await this.VerifyNewsAsAnon({ edited });
        }

        if (this.testSetUpData.contentTypeforTest.contentType === this.testSetUpData.validContentTypeList.publication
            && this.testSetUpData.urlForTest.url === this.testSetUpData.validTestURLList.nisra_url)
        {
            await this.VerifyPublicationAsAnon({ edited });
        }

        if (this.testSetUpData.contentTypeforTest.contentType === this.testSetUpData.validContentTypeList.publication
            && this.testSetUpData.urlForTest.url === this.testSetUpData.validTestURLList.nmsc_url)
        {
            await this.VerifyPublicationAsAnonNSMC();
        }

        if (this.testSetUpData.contentTypeforTest.contentType === this.testSetUpData.validContentTypeList.secureMarket)
        {
            await this.VerifySecureMarketAsAnon({ edited });
        }

        if (this.testSetUpData.contentTypeforTest.contentType === this.testSetUpData.validContentTypeList.secureStats)
        {
            await this.VerifySecureStatisticsAsAnon({ edited });
        }
    }

    // this method is used for the searchFacetsAsAnon method above as it is reused multiple times is accepts the edited param to determine what content to seek
    async verifyContent(edited: boolean)
    {
        // count exact results for created content
        const searchResults = this.getSearchResults(this.testSetUpData.contentTitleforTest.contentTitle);
        const searchCount = await searchResults.count();

        if (searchCount > 0 && this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published)
        {
            // Content is found in search and is in a published state so verify content 
            await this.verifyNodePageForSearch(edited);
        }

        if (searchCount === 0 && this.testSetUpData.moderationStateForTest.moderationState != this.testSetUpData.validModerationStates.published)
        {
            // content is not found in search results as it is not in a published state
            await this.testSteps.LogInfo(`${this.testSetUpData.contentTitleforTest.contentTitle} - Test has passed successfully - Unpublished content does NOT appear is search results as expected`);
        }

        if (searchCount > 0 && this.testSetUpData.moderationStateForTest.moderationState !== this.testSetUpData.validModerationStates.published)
        {
            // content is found in search results and it shouldnt be as it is published
            throw new Error(`${this.testSetUpData.contentTitleforTest.contentTitle} - Test has failed - content IS displayed in search results and should not be (content not published)`);
        }

        if (searchCount === 0 && this.testSetUpData.moderationStateForTest.moderationState !== this.testSetUpData.validModerationStates.published)
        {
            // content is not found in search results but it should be as it is published solr search may need refreshed 
            // try to remove last char from title and search again to refresh cache if still not found catch fail 
            try
            {
                // wait 5 seconds and refresh page
                await this.page.waitForTimeout(5000);
                await this.page.reload();

                // remove last char from title
                const updatedTitle = this.testSetUpData.contentTitleforTest.contentTitle.slice(0, -1);
                // seatch again with new title
                await this.searchPage.enterContentTitleInSearch(updatedTitle);
                await this.searchPage.clickSearchButton();

                // Content is found in search and is in a published state so verify content 
                await this.verifyNodePageForSearch(edited);
            }
            catch
            {
                throw new Error(`${this.testSetUpData.contentTitleforTest.contentTitle} - Test has failed - content IS NOT displayed in search results and should be (content is published)`);
            }
        }
    }

    // Unique Article verification for anonymous users
    async VerifyAlertAsAnon({ edited }: ContentEdited)
    {
        // nav back to homepage
        await this.page.locator('#nav-main-menu').getByRole('link', { name: 'Home', exact: true }).click();
        await this.homePage.homePageURLCheck();
        // clicking Safety alerts on Additioanl links section
        await this.homePage.clickSafetyAlertsNavLink();
        await this.alertFacetPage.alertPageURLCheck();

        if (!edited && this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published)
        {
            await this.alertFacetPage.enterContentTitleInSearch(this.testData.Alert.title);
            await this.alertFacetPage.clickalertFacetSearchButton();

            try
            {
                await this.testSteps.LogInfo('Published content has appeared in search results when it SHOULD - "' + this.testSetUpData.contentTitleforTest.contentTitle + '"');
                await expect(this.page.locator(`//a/h3/span[contains(text(), "${this.testData.Alert.title}")]`)).toBeVisible();
            }
            catch
            {
                await this.testSteps.LogInfo('Published content has NOT appeared in search results when it SHOULD - "' + this.testSetUpData.contentTitleforTest.contentTitle + '"');
                // wait 5 seconds and refresh page
                await this.testSteps.LogInfo('Wating 5 seconds');
                await this.page.waitForTimeout(5000);
                await this.testSteps.LogInfo('Reloading page');
                await this.page.reload();

                // remove last char from title
                const updatedTitle = this.testData.Alert.title.slice(0, -1);
                // seatch again with new title
                await this.testSteps.LogInfo('Performing second search having removed final character from title to refresh solar cache - "' + updatedTitle + '"');
                await this.alertFacetPage.enterContentTitleInSearch(updatedTitle);
                await this.alertFacetPage.clickalertFacetSearchButton();
            }

            // verify
            await expect(this.page.locator(`//a/h3/span[contains(text(), "${this.testData.Alert.title}")]`)).toBeVisible();

            await this.alertFacetPage.clickFacetFilteralertPublishedDateSpan();
            await this.alertFacetPage.clickFacetFilterPubDateFilter();

            await expect(this.page.locator(`//a/h3/span[contains(text(), "${this.testData.Alert.title}")]`)).toBeVisible();
            await this.verifyContent(edited);

        }

        if (!edited && this.testSetUpData.moderationStateForTest.moderationState !== this.testSetUpData.validModerationStates.published)
        {
            await this.alertFacetPage.enterContentTitleInSearch(this.testData.Alert.title);
            await this.alertFacetPage.clickalertFacetSearchButton();
            // add filters
            await this.alertFacetPage.clickFacetFilteralertPublishedDateSpan();
            await this.alertFacetPage.clickFacetFilterPubDateFilter();

            // verify            
            await expect(this.page.locator(`//a/h3/span[contains(text(), "${this.testData.Alert.title}")]`)).toBeHidden();
        }

        if (edited && this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published)
        {
            await this.alertFacetPage.enterContentTitleInSearch(this.testData.Alert.titleEdited);
            await this.alertFacetPage.clickalertFacetSearchButton();
            // add filters
            await this.alertFacetPage.clickFacetFilteralertPublishedDateSpan();
            await this.alertFacetPage.clickFacetFilterPubDateEditedFilter();
            // verify            
            await expect(this.page.locator(`//a/h3/span[contains(text(), "${this.testData.Alert.titleEdited}")]`)).toBeVisible();
            // full verification of content edited param is passed along through methods steming from test itself
            await this.verifyContent(edited);
        }

        if (edited && this.testSetUpData.moderationStateForTest.moderationState !== this.testSetUpData.validModerationStates.published)
        {
            await this.alertFacetPage.enterContentTitleInSearch(this.testData.Alert.titleEdited);
            await this.alertFacetPage.clickalertFacetSearchButton();
            // add filters
            await this.alertFacetPage.clickFacetFilteralertPublishedDateSpan();
            await this.alertFacetPage.clickFacetFilterPubDateFilter();

            // verify            
            await expect(this.page.locator(`//a/h3/span[contains(text(), "${this.testData.Alert.titleEdited}")]`)).toBeHidden();
        }
    }

    // Unique Article verification for anonymous users
    async VerifyArticleAsAnon({ edited }: ContentEdited)
    {
        const article = this.testData.Article;
        const articleAreas = edited
            ? [article.areaOfExpertiseEdited, article.areaOfExpertise2Edited]
            : [article.areaOfExpertise, article.areaOfExpertise2];
        const articleServices = edited
            ? [article.serviceEdited, article.service2Edited]
            : [article.service, article.service2];
        const title = edited ? article.titleEdited : article.title;
        const isPublished = this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published;

        const verifyArticleListing = async () =>
        {
            const articleLink = this.page.getByRole('link', { name: title, exact: true });
            if (isPublished)
            {
                await expect(articleLink).toBeVisible();
                await articleLink.click();
                await this.verificationHelper.verifyChosenContent({ edited });
            }
            else
            {
                await expect(articleLink).toBeHidden();
            }
        };

        await this.testSteps.LogInfo('Opening Home to verify Areas of Expertise');
        await this.homePage.navigateToHome();
        await expect(this.page.getByRole('heading', { name: 'Areas of Expertise', level: 2, exact: true })).toBeVisible();

        for (const [areaIndex, areaOfExpertise] of articleAreas.entries())
        {
            if (areaIndex > 0)
            {
                await this.testSteps.LogInfo('Returning Home to verify the next Area of Expertise');
                await this.homePage.navigateToHome();
                await expect(this.page.getByRole('heading', { name: 'Areas of Expertise', level: 2, exact: true })).toBeVisible();
            }

            if (areaOfExpertise === '- None -')
            {
                await expect(this.page.getByRole('heading', { level: 3, name: areaOfExpertise, exact: true })).toBeHidden();
                continue;
            }

            const expertiseCard = this.page.locator('a.card').filter({
                has: this.page.getByRole('heading', { level: 3, name: areaOfExpertise, exact: true })
            });
            await this.testSteps.LogInfo(`Opening Area of Expertise "${areaOfExpertise}"`);
            await expertiseCard.click();

            for (const [serviceIndex, service] of articleServices.entries())
            {
                if (serviceIndex > 0)
                {
                    await this.testSteps.LogInfo(`Returning to Area of Expertise "${areaOfExpertise}" for the next Service`);
                    await this.homePage.navigateToHome();
                    await expect(this.page.getByRole('heading', { name: 'Areas of Expertise', level: 2, exact: true })).toBeVisible();
                    await this.page.locator('a.card').filter({
                        has: this.page.getByRole('heading', { level: 3, name: areaOfExpertise, exact: true })
                    }).click();
                }

                if (service === '- None -')
                {
                    await expect(this.page.getByRole('link', { name: service, exact: true })).toBeHidden();
                    continue;
                }

                await this.testSteps.LogInfo(`Opening Service "${service}" under Area of Expertise "${areaOfExpertise}"`);
                await this.page.getByRole('link', { name: service, exact: true }).click();
                await verifyArticleListing();
            }
        }

        await this.testSteps.LogInfo('Opening Services to verify Areas of Expertise');
        await this.page.getByRole('link', { name: 'Services', exact: true }).click();
        await expect(this.page.getByRole('heading', { name: 'Services', level: 1, exact: true })).toBeVisible();

        for (const service of articleServices)
        {
            const serviceCard = this.page.locator('a.card').filter({
                has: this.page.getByRole('heading', { level: 3, name: service, exact: true })
            });

            if (service === '- None -')
            {
                await expect(serviceCard).toBeHidden();
                continue;
            }

            await this.testSteps.LogInfo(`Opening Service "${service}" to verify its Areas of Expertise`);
            await serviceCard.click();

            for (const [areaIndex, areaOfExpertise] of articleAreas.entries())
            {
                if (areaIndex > 0)
                {
                    await this.page.getByRole('link', { name: 'Services', exact: true }).click();
                    await expect(this.page.getByRole('heading', { name: 'Services', level: 1, exact: true })).toBeVisible();
                    await serviceCard.click();
                }

                const expertiseCard = this.page.locator('div.card').filter({
                    has: this.page.getByRole('heading', { level: 3, name: areaOfExpertise, exact: true })
                });
                if (areaOfExpertise === '- None -')
                {
                    await expect(expertiseCard).toBeHidden();
                    continue;
                }

                await expect(expertiseCard).toBeVisible();
                await this.testSteps.LogInfo(`Opening Area of Expertise "${areaOfExpertise}" under Service "${service}"`);
                await expertiseCard.getByRole('link', { name: areaOfExpertise, exact: true }).click();
                await verifyArticleListing();
            }

            await this.page.getByRole('link', { name: 'Services', exact: true }).click();
            await expect(this.page.getByRole('heading', { name: 'Services', level: 1, exact: true })).toBeVisible();
        }
    }
    async VerifyArticleCorrectDisplays()
    {
        const areaOfExpertiseLinks = [
            'Animal Health and Welfare',
            'Sustainable Livestock',
            'Grassland and Plant Science',
            'Environmental Protection',
            'Food Quality and Safety',
            'Fisheries and Aquatic Ecosystems',
            'Economics',
        ];
        const serviceHeadings = [
            'Specialist Advice',
            'Diagnostic & Analytical',
            'Research & Development',
            'Specialist Facilities',
        ];

        await this.testSteps.LogInfo('Opening Home to verify Areas of Expertise are displayed');
        await this.homePage.navigateToHome();
        await expect(this.page.getByRole('heading', { name: 'Areas of Expertise', level: 2, exact: true })).toBeVisible();

        for (const linkText of areaOfExpertiseLinks)
        {
            await this.testSteps.LogInfo(`Verifying Area of Expertise card "${linkText}" is visible`);
            const expertiseCard = this.page.locator('a.card').filter({
                has: this.page.getByRole('heading', { level: 3, name: linkText, exact: true })
            });
            await expect(expertiseCard).toBeVisible();
            await this.testSteps.LogInfo(`Opening Area of Expertise "${linkText}" to verify Service headings`);
            await expertiseCard.click();

            for (const headingText of serviceHeadings)
            {
                await this.testSteps.LogInfo(`Verifying Service heading "${headingText}" is visible under Area of Expertise "${linkText}"`);
                await expect(this.page.getByRole('link', { name: headingText, exact: true })).toBeVisible();
            }

            await this.homePage.navigateToHome();
            await expect(this.page.getByRole('heading', { name: 'Areas of Expertise', level: 2, exact: true })).toBeVisible();
        }

        await this.testSteps.LogInfo('Opening Services to verify Service cards are displayed');
        await this.page.getByRole('link', { name: 'Services', exact: true }).click();
        await expect(this.page.getByRole('heading', { name: 'Services', level: 1, exact: true })).toBeVisible();

        for (const headingText of serviceHeadings)
        {
            await this.testSteps.LogInfo(`Verifying Service card "${headingText}" is visible`);
            const serviceCard = this.page.locator('a.card').filter({
                has: this.page.getByRole('heading', { level: 3, name: headingText, exact: true })
            });
            await expect(serviceCard).toBeVisible();
            await this.testSteps.LogInfo(`Opening Service "${headingText}" to verify Areas of Expertise`);
            await serviceCard.click();

            for (const linkText of areaOfExpertiseLinks)
            {
                await this.testSteps.LogInfo(`Verifying Area of Expertise card "${linkText}" is visible under Service "${headingText}"`);
                const expertiseCard = this.page.locator('div.card').filter({
                    has: this.page.getByRole('heading', { level: 3, name: linkText, exact: true })
                });
                await expect(expertiseCard).toBeVisible();
                await expect(expertiseCard.getByRole('link', { name: linkText, exact: true })).toBeVisible();
            }

            await this.page.getByRole('link', { name: 'Services', exact: true }).click();
            await expect(this.page.getByRole('heading', { name: 'Services', level: 1, exact: true })).toBeVisible();
        }
    }

    async VerifyArticleAsAnonETINI()
    {
        await this.page.getByRole('link', { name: 'Inspection', exact: true }).click();
        await expect(this.page.getByRole('heading', { name: 'Inspection', level: 1, exact: true })).toBeVisible();

        await this.page.locator('a.card').filter({
            has: this.page.getByRole('heading', { name: this.testData.Article.SitetopicETI, level: 2, exact: true })
        }).click();
        await expect(this.page.getByRole('heading', { name: this.testData.Article.SitetopicETI, level: 1, exact: true })).toBeVisible();

        await this.page.locator('a.card').filter({
            has: this.page.getByRole('heading', { name: this.testData.Article.Sitetopic2ETI, level: 2, exact: true })
        }).click();
        await expect(this.page.getByRole('heading', { name: this.testData.Article.Sitetopic2ETI, level: 1, exact: true })).toBeVisible();

        if (this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published)
        {
            await this.page.locator('.views-field-title').getByRole('link', { name: this.testData.Article.title, exact: true }).click();
            await expect(this.page.getByRole('heading', { name: this.testData.Article.title, level: 1, exact: true })).toBeVisible();
        }
        else
        {
            await expect(this.page.getByRole('heading', { name: this.testData.Article.title, level: 1, exact: true })).toBeHidden();
        }

    }

    async VerifyArticleAsAnonHSE()
    {
        await this.page.getByRole('link', { name: 'Industries and Topics', exact: true }).click();
        await expect(this.page.getByRole('heading', { name: 'Industries and Topics', level: 1, exact: true })).toBeVisible();

        await this.page.locator('a.card').filter({
            has: this.page.getByRole('heading', { name: this.testData.Article.sitetopicHSE, level: 3, exact: true })
        }).click();
        await expect(this.page.getByRole('heading', { name: this.testData.Article.sitetopicHSE, level: 1, exact: true })).toBeVisible();

        if (this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published)
        {
            await this.page.locator('.views-field-title').getByRole('link', { name: this.testData.Article.title, exact: true }).click();
            await expect(this.page.getByRole('heading', { name: this.testData.Article.title, level: 1, exact: true })).toBeVisible();
        }
        else
        {
            await expect(this.page.getByRole('heading', { name: this.testData.Article.title, level: 1, exact: true })).toBeHidden();
        }

        await this.page.getByRole('link', { name: 'Industries and Topics', exact: true }).click();
        await expect(this.page.getByRole('heading', { name: 'Industries and Topics', level: 1, exact: true })).toBeVisible();

        await this.page.locator('a.card').filter({
            has: this.page.getByRole('heading', { name: this.testData.Article.sitetopic2HSE, level: 3, exact: true })
        }).click();
        await expect(this.page.getByRole('heading', { name: this.testData.Article.sitetopic2HSE, level: 1, exact: true })).toBeVisible();

        if (this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published)
        {
            await this.page.locator('.views-field-title').getByRole('link', { name: this.testData.Article.title, exact: true }).click();
            await expect(this.page.getByRole('heading', { name: this.testData.Article.title, level: 1, exact: true })).toBeVisible();
        }
        else
        {
            await expect(this.page.getByRole('heading', { name: this.testData.Article.title, level: 1, exact: true })).toBeHidden();
        }
    }

    // Unique Consultation verification for anonymous users
    async searchConsultationFacetsAsAnon(edited: boolean)
    {
        // nav back to homepage
        await this.page.locator('#nav-main-menu').getByRole('link', { name: 'Home', exact: true }).click();
        await this.homePage.homePageURLCheck();
        // clicking more news link on the homepage
        await this.homePage.clickConsultationNavLink();
        await this.consultationFacetPage.consultationPageURLCheck();

        if (!edited && this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published)
        {
            await this.consultationFacetPage.enterContentTitleInSearch(this.testData.Consultation.title);
            await this.consultationFacetPage.clickConsultationFacetSearchButton();

            try
            {
                await this.testSteps.LogInfo('Published content has appeared in search results when it SHOULD - "' + this.testSetUpData.contentTitleforTest.contentTitle + '"');
                await expect(this.page.locator(`//a/h3/span[contains(text(), "${this.testData.Consultation.title}")]`)).toBeVisible();
            }
            catch
            {
                await this.testSteps.LogInfo('Published content has NOT appeared in search results when it SHOULD - "' + this.testSetUpData.contentTitleforTest.contentTitle + '"');
                // wait 5 seconds and refresh page
                await this.testSteps.LogInfo('Wating 5 seconds');
                await this.page.waitForTimeout(5000);
                await this.testSteps.LogInfo('Reloading page');
                await this.page.reload();

                // remove last char from title
                const updatedTitle = this.testData.Consultation.title.slice(0, -1);
                // seatch again with new title
                await this.testSteps.LogInfo('Performing second search having removed final character from title to refresh solar cache - "' + updatedTitle + '"');
                await this.consultationFacetPage.enterContentTitleInSearch(updatedTitle);
                await this.consultationFacetPage.clickConsultationFacetSearchButton();
            }

            // verify
            await expect(this.page.locator(`//a/h3/span[contains(text(), "${this.testData.Consultation.title}")]`)).toBeVisible();

            // add filters
            await this.consultationFacetPage.selectFacetFilterConsultationTopic();
            await this.consultationFacetPage.clickFacetFilterConsultationPublishedDateSpan();
            await this.consultationFacetPage.clickFacetFilterPubDateFilter();

            // full verification of content edited param is passed along through methods steming from test itself
            await this.verifyContent(edited);
        }

        if (!edited && this.testSetUpData.moderationStateForTest.moderationState !== this.testSetUpData.validModerationStates.published)
        {
            await this.consultationFacetPage.enterContentTitleInSearch(this.testData.Consultation.title);
            await this.consultationFacetPage.clickConsultationFacetSearchButton();
            // add filters
            await this.consultationFacetPage.selectFacetFilterConsultationTopic();
            await this.consultationFacetPage.clickFacetFilterConsultationPublishedDateSpan();
            await this.consultationFacetPage.clickFacetFilterPubDateFilter();

            // verify            
            await expect(this.page.locator(`//a/h3/span[contains(text(), "${this.testData.Consultation.title}")]`)).toBeHidden();
        }

        if (edited && this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published)
        {
            await this.consultationFacetPage.enterContentTitleInSearch(this.testData.Consultation.titleEdited);
            await this.consultationFacetPage.clickConsultationFacetSearchButton();
            // add filters
            await this.consultationFacetPage.selectFacetFilterConsultationTopic(true);
            await this.consultationFacetPage.clickFacetFilterConsultationPublishedDateSpan();
            await this.consultationFacetPage.clickFacetFilterPubDateEditedFilter();
            // verify            
            await expect(this.page.locator(`//a/h3/span[contains(text(), "${this.testData.Consultation.titleEdited}")]`)).toBeVisible();
            // full verification of content edited param is passed along through methods steming from test itself
            await this.verifyContent(edited);
        }

        if (edited && this.testSetUpData.moderationStateForTest.moderationState !== this.testSetUpData.validModerationStates.published)
        {
            await this.consultationFacetPage.enterContentTitleInSearch(this.testData.Consultation.titleEdited);
            await this.consultationFacetPage.clickConsultationFacetSearchButton();
            // add filters
            await this.consultationFacetPage.selectFacetFilterConsultationTopic(true);
            await this.consultationFacetPage.clickFacetFilterConsultationPublishedDateSpan();
            await this.consultationFacetPage.clickFacetFilterPubDateEditedFilter();
            // verify            
            await expect(this.page.locator(`//a/h3/span[contains(text(), "${this.testData.Consultation.titleEdited}")]`)).toBeHidden();
        }

    }

    // Unique News verification for anonymous users
    async VerifyNewsAsAnon({ edited }: ContentEdited)
    {
        await this.page.locator('#nav-main-menu').getByRole('link', { name: 'Home', exact: true }).click();
        await this.homePage.homePageURLCheck();
        await this.homePage.clickNewsLink();
        await this.newsFacetPage.newsPageURLCheck();

        const newsTitle = edited ? this.testData.News.titleEdited : this.testData.News.title;
        const searchResult = this.getSearchResults(newsTitle);
        await this.newsFacetPage.enterContentTitleInSearch(newsTitle);
        await this.newsFacetPage.clickNewsFacetSearchButton();

        const isPublished = this.testSetUpData.moderationStateForTest.moderationState
            === this.testSetUpData.validModerationStates.published;

        if (isPublished)
        {
            try
            {
                await this.testSteps.LogInfo('Published content has appeared in search results when it SHOULD - "' + this.testSetUpData.contentTitleforTest.contentTitle + '"');
                await expect(searchResult).toBeVisible();
            }
            catch
            {
                await this.testSteps.LogInfo('Published content has NOT appeared in search results when it SHOULD - "' + this.testSetUpData.contentTitleforTest.contentTitle + '"');
                // wait 5 seconds and refresh page
                await this.testSteps.LogInfo('Wating 5 seconds');
                await this.page.waitForTimeout(8000);
                await this.testSteps.LogInfo('Reloading page');
                await this.page.reload();

                // Search again using the first 8 characters of the title as sorts by Date publsihed using relevance search
                const updatedTitle = this.testSetUpData.contentTitleforTest.contentTitle.slice(0, 8);
                await this.testSteps.LogInfo('Performing second search using the first 8 characters of the title - "' + updatedTitle + '"');
                await this.newsFacetPage.enterContentTitleInSearch(updatedTitle);
                await this.newsFacetPage.clickNewsFacetSearchButton();
                await this.testSteps.LogInfo('Published content has NOW appeared in search results after searching with the first 8 characters - "' + this.testSetUpData.contentTitleforTest.contentTitle + '"');
                await expect(searchResult).toBeVisible();
            }

        }

        await this.newsFacetPage.selectFacetFilterNewsType(edited);
        await this.newsFacetPage.selectFacetFilterNewsTopic(edited);
        await this.newsFacetPage.clickFacetFilterPubDateSpan();
        if (edited)
        {
            await this.newsFacetPage.clickFacetFilterPubDateEditedFilter();
        }
        else
        {
            await this.newsFacetPage.clickFacetFilterPubDateFilter();
        }

        if (!isPublished)
        {
            await expect(searchResult).toBeHidden();
            return;
        }

        await expect(searchResult).toBeVisible();
        await this.verifyContent(edited);
    }

    // Unique Contact verification for anonymous users
    async VerifyContactAsAnon({ edited }: ContentEdited)
    {
        await this.testSteps.LogInfo('----- Verifying Contact Topics -----');
        const contact = this.testData.Contact;
        const title = edited ? contact.titleEdited : contact.title;
        const isPublished = this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published;
        const openLinkContaining = async (text: string, exact = false) =>
        {
            const link = exact
                ? this.page.getByRole('link', { name: text, exact: true })
                : this.page.getByRole('link').filter({ hasText: text }).first();

            await this.testSteps.LogInfo(`Opening link containing text: "${text}"`);

            await expect(link).toBeVisible();
            await link.click();
        };
        const verifyContactTopicListing = async () =>
        {
            await this.clickSeeAllContactsInTopic();
            const contactLink = this.page.getByRole('link').filter({ hasText: title }).first();
            if (isPublished)
            {
                await this.testSteps.LogInfo(`Verifying published contact topic "${title}" is visible`);
                try
                {
                    await expect(contactLink).toBeVisible();
                }
                catch
                {
                    //await this.page.waitForTimeout(2000);
                    await this.page.reload();
                    await expect(contactLink).toBeVisible();
                }
                await contactLink.click();
                await this.verificationHelper.verifyChosenContent({ edited });
            }
            else
            {
                await this.testSteps.LogInfo(`Verifying unpublished contact topic "${title}" is not visible`);
                try
                {
                    await expect(contactLink).toBeHidden();
                }
                catch
                {
                    //await this.page.waitForTimeout(2000);
                    await this.page.reload();
                    await expect(contactLink).toBeHidden();
                }
            }
        };

        if (edited)
        {
            await this.testSteps.LogInfo('----- Verifying Edited Contact Topics -----');
            if (contact.statisticsEdited !== '- None -')
            {
                await this.homePage.navigateToHome();
                await openLinkContaining('Statistics and Research');
                await openLinkContaining(contact.statisticsEdited);
                await verifyContactTopicListing();
            }
            if (contact.researchAndSupportEdited !== '- None -')
            {
                await this.homePage.navigateToHome();
                await this.homePage.enterContentTitleInSearch(contact.researchAndSupportEdited);
                await this.homePage.clickSearchButton();
                const editedResearchLink = this.page.getByRole('link').filter({
                    has: this.page.getByRole('heading', { name: contact.researchAndSupportEdited, exact: true })
                });
                await expect(editedResearchLink).toBeVisible();
                await editedResearchLink.click();
                await verifyContactTopicListing();
            }
            return;
        }

        await this.testSteps.LogInfo('----- Verifying via Statistics -----');
        await this.homePage.navigateToHome();
        await openLinkContaining(`${contact.statistics} ${contact.statisticslevel1}`);
        await openLinkContaining('Census Information');
        await openLinkContaining(`${contact.statisticslevel2} Find information`);
        await openLinkContaining(contact.statisticslevel3);
        await verifyContactTopicListing();

        await this.homePage.navigateToHome();
        await openLinkContaining('Statistics and Research');
        await openLinkContaining(contact.statistics2);
        await verifyContactTopicListing();

        await this.testSteps.LogInfo('----- Verifying via Research and support -----');
        await this.homePage.navigateToHome();
        await this.homePage.enterContentTitleInSearch(contact.researchAndSupport);
        await this.homePage.clickSearchButton();
        const researchAndSupportLink = this.page.getByRole('link').filter({
            has: this.page.getByRole('heading', { name: contact.researchAndSupport, exact: true })
        });
        await expect(researchAndSupportLink).toBeVisible();
        await researchAndSupportLink.click();
        await openLinkContaining(contact.researchAndSupportlevel1);
        await openLinkContaining(contact.researchAndSupportlevel2);
        await verifyContactTopicListing();

        await this.homePage.navigateToHome();
        await this.homePage.enterContentTitleInSearch(contact.researchAndSupport2);
        await this.homePage.clickSearchButton();
        const researchAndSupport2Link = this.page.getByRole('link').filter({
            has: this.page.getByRole('heading', { name: contact.researchAndSupport2, exact: true })
        });
        await expect(researchAndSupport2Link).toBeVisible();
        await researchAndSupport2Link.click();
        await verifyContactTopicListing();
    }

    // Unique Link verification for anonymous users
    async verifyLinkAsAnon({ edited }: ContentEdited)
    {
        await this.basePage.logOut();
        await this.homePage.homePageURLCheck();

        await this.homePage.verifyLink({ edited });
    }

    // Unique Publication verification for anonymous users
    async VerifyPublicationAsAnon({ edited }: ContentEdited)
    {
        await this.testSteps.LogInfo('----- Verifying Publication Topics -----');
        const publication = this.testData.Publication;
        const title = edited ? publication.titleEdited : publication.title;
        const statistics = edited ? publication.statisticsEdited : publication.statistics;
        const research = edited ? publication.researchEdited : publication.research;
        const isPublished = this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published;
        const openLinkContaining = async (text: string, exact = false) =>
        {
            const link = exact
                ? this.page.getByRole('link', { name: text, exact: true })
                : this.page.getByRole('link').filter({ hasText: text }).first();

            await this.testSteps.LogInfo(`Opening link containing text: "${text}"`);

            await expect(link).toBeVisible();
            await link.click();
        };
        const verifyPublicationTopicListing = async () =>
        {
            const publicationLink = this.page.getByRole('link').filter({ hasText: title }).first();
            if (isPublished)
            {
                await this.testSteps.LogInfo(`Verifying published publication "${title}" is visible`);
                try
                {
                    await expect(publicationLink).toBeVisible();
                }
                catch
                {
                    const seeAllPublicationsLink = this.page.getByRole('link', {
                        name: 'See all publications in this topic',
                        exact: true
                    });
                    if (await seeAllPublicationsLink.isVisible())
                    {
                        await seeAllPublicationsLink.click();
                    }
                    await expect(publicationLink).toBeVisible();
                }
                await publicationLink.click();
                await this.verificationHelper.verifyChosenContent({ edited });
            }
            else
            {
                await this.testSteps.LogInfo(`Verifying unpublished publication "${title}" is not visible`);
                try
                {
                    await expect(publicationLink).toBeHidden();
                }
                catch
                {
                    await this.page.reload();
                    await expect(publicationLink).toBeHidden();
                }
            }
        };

        if (statistics.length > 0 && statistics[0] !== '- None -')
        {
            await this.testSteps.LogInfo('----- Verifying Publication via Statistics -----');
            await this.homePage.navigateToHome();
            if (edited)
            {
                await openLinkContaining('Statistics and Research');
                for (const statistic of statistics)
                {
                    await openLinkContaining(statistic);
                }
            }
            else
            {
                await openLinkContaining(`${statistics[0]} ${statistics[1]}`);
                await openLinkContaining('Census Information');
                await openLinkContaining(`${statistics[2]} Find information`);
                for (const statistic of statistics.slice(3))
                {
                    await openLinkContaining(statistic);
                }
            }
            await verifyPublicationTopicListing();
        }

        if (research.length > 0 && research[0] !== '- None -')
        {
            await this.testSteps.LogInfo('----- Verifying Publication via Research and support -----');
            await this.homePage.navigateToHome();
            await this.homePage.enterContentTitleInSearch(research[0]);
            await this.homePage.clickSearchButton();
            const researchLink = this.page.getByRole('link').filter({
                has: this.page.getByRole('heading', { name: research[0], exact: true })
            });
            await expect(researchLink).toBeVisible();
            await researchLink.click();
            for (const researchTopic of research.slice(1))
            {
                await openLinkContaining(researchTopic);
            }
            await verifyPublicationTopicListing();
        }
    }

    // Unique Publication verification for anonymous users
    async VerifyPublicationAsAnonNSMC()
    {
        await this.page.getByRole('link', { name: 'Areas of Co-Operation', exact: true }).click();
        await expect(this.page.getByRole('heading', { name: 'Areas of Co-Operation', level: 1, exact: true })).toBeVisible();

        await this.page.locator('a.card').filter({
            has: this.page.getByRole('heading', { name: this.testData.Publication.AreaOfCooperation, level: 3, exact: true })
        }).click();
        await expect(this.page.getByRole('heading', { name: this.testData.Publication.AreaOfCooperation, level: 1, exact: true })).toBeVisible();

        if (this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published)
        {
            await this.page.locator('a.card').filter({
                has: this.page.getByRole('heading', { name: this.testData.Publication.title, level: 3, exact: true })
            }).click();
            await expect(this.page.getByRole('heading', { name: this.testData.Publication.title, level: 1, exact: true })).toBeVisible();
        }
        else
        {
            await expect(this.page.getByRole('heading', { name: this.testData.Publication.title, level: 1, exact: true })).toBeHidden();
        }
    }

    // Unique Secure Market verification for anonymous users
    async VerifySecureMarketAsAnon({ edited }: ContentEdited)
    {
        await this.testSteps.LogInfo('----- Verifying Secure Market Topics -----');
        const secureMarket = this.testData.SecureMarket;
        const title = edited ? secureMarket.titleEdited : secureMarket.title;
        const statistics = edited ? this.testData.Publication.statisticsEdited : this.testData.Publication.statistics;
        const research = edited ? this.testData.Publication.researchEdited : this.testData.Publication.research;
        const isPublished = this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published;
        const openLinkContaining = async (text: string, exact = false) =>
        {
            const link = exact
                ? this.page.getByRole('link', { name: text, exact: true })
                : this.page.getByRole('link').filter({ hasText: text }).first();

            await this.testSteps.LogInfo(`Opening link containing text: "${text}"`);

            await expect(link).toBeVisible();
            await link.click();
        };
        const verifySecureMarketTopicListing = async () =>
        {
            const secureMarketLink = this.page.getByRole('link').filter({ hasText: title }).first();
            if (isPublished)
            {
                await this.testSteps.LogInfo(`Verifying published secure market "${title}" is visible`);
                try
                {
                    await expect(secureMarketLink).toBeVisible();
                }
                catch
                {
                    const seeAllPublicationsLink = this.page.getByRole('link', {
                        name: 'See all publications in this topic',
                        exact: true
                    });
                    if (await seeAllPublicationsLink.isVisible())
                    {
                        await seeAllPublicationsLink.click();
                    }

                    // enter title into field with the id 'edit-search-publications--2'
                    await this.page.fill('#edit-search-publications--2', title);
                    // click the input field with the id edit-submit-publication-search--2
                    await this.page.click('#edit-submit-publication-search--2');
                    await expect(secureMarketLink).toBeVisible();
                }
                await secureMarketLink.click();
                await this.verificationHelper.verifyChosenContent({ edited });
            }
            else
            {
                await this.testSteps.LogInfo(`Verifying unpublished secure market "${title}" is not visible`);
                try
                {
                    await expect(secureMarketLink).toBeHidden();
                }
                catch
                {
                    await this.page.reload();
                    await expect(secureMarketLink).toBeHidden();
                }
            }
        };

        if (statistics.length > 0 && statistics[0] !== '- None -')
        {
            await this.testSteps.LogInfo('----- Verifying Secure Market via Statistics -----');
            await this.homePage.navigateToHome();
            if (edited)
            {
                await openLinkContaining('Statistics and Research');
                for (const statistic of statistics)
                {
                    await openLinkContaining(statistic);
                }
            }
            else
            {
                await openLinkContaining(`${statistics[0]} ${statistics[1]}`);
                await openLinkContaining('Census Information');
                await openLinkContaining(`${statistics[2]} Find information`);
                for (const statistic of statistics.slice(3))
                {
                    await openLinkContaining(statistic);
                }
            }
            await verifySecureMarketTopicListing();
        }

        if (research.length > 0 && research[0] !== '- None -')
        {
            await this.testSteps.LogInfo('----- Verifying Secure Market via Research and support -----');
            await this.homePage.navigateToHome();
            await this.homePage.enterContentTitleInSearch(research[0]);
            await this.homePage.clickSearchButton();
            const researchLink = this.page.getByRole('link').filter({
                has: this.page.getByRole('heading', { name: research[0], exact: true })
            });
            await expect(researchLink).toBeVisible();
            await researchLink.click();
            for (const researchTopic of research.slice(1))
            {
                await openLinkContaining(researchTopic);
            }
            await verifySecureMarketTopicListing();
        }
    }

    // Unique Secure Statistics verification for anonymous users
    async VerifySecureStatisticsAsAnon({ edited }: ContentEdited)
    {
        await this.testSteps.LogInfo('----- Verifying Secure Statistics Topics -----');
        const secureStatistics = this.testData.SecureStatistics;
        const title = edited ? secureStatistics.titleEdited : secureStatistics.title;
        const statistics = edited ? this.testData.Publication.statisticsEdited : this.testData.Publication.statistics;
        const research = edited ? this.testData.Publication.researchEdited : this.testData.Publication.research;
        const isPublished = this.testSetUpData.moderationStateForTest.moderationState === this.testSetUpData.validModerationStates.published;
        const openLinkContaining = async (text: string, exact = false) =>
        {
            const link = exact
                ? this.page.getByRole('link', { name: text, exact: true })
                : this.page.getByRole('link').filter({ hasText: text }).first();

            await this.testSteps.LogInfo(`Opening link containing text: "${text}"`);

            await expect(link).toBeVisible();
            await link.click();
        };
        const verifySecureStatisticsTopicListing = async () =>
        {
            const secureStatisticsLink = this.page.getByRole('link').filter({ hasText: title }).first();
            if (isPublished)
            {
                await this.testSteps.LogInfo(`Verifying published secure statistics "${title}" is visible`);
                try
                {
                    await expect(secureStatisticsLink).toBeVisible();
                }
                catch
                {
                    const seeAllPublicationsLink = this.page.getByRole('link', {
                        name: 'See all publications in this topic',
                        exact: true
                    });
                    if (await seeAllPublicationsLink.isVisible())
                    {
                        await seeAllPublicationsLink.click();
                    }

                    // enter title into field with the id 'edit-search-publications--2'
                    await this.page.fill('#edit-search-publications--2', title);
                    // click the input field with the id edit-submit-publication-search--2
                    await this.page.click('#edit-submit-publication-search--2');
                    await expect(secureStatisticsLink).toBeVisible();
                }
                await secureStatisticsLink.click();
                await this.verificationHelper.verifyChosenContent({ edited });
            }
            else
            {
                await this.testSteps.LogInfo(`Verifying unpublished secure statistics "${title}" is not visible`);
                try
                {
                    await expect(secureStatisticsLink).toBeHidden();
                }
                catch
                {
                    await this.page.reload();
                    await expect(secureStatisticsLink).toBeHidden();
                }
            }
        };

        if (statistics.length > 0 && statistics[0] !== '- None -')
        {
            await this.testSteps.LogInfo('----- Verifying Secure Market via Statistics -----');
            await this.homePage.navigateToHome();
            if (edited)
            {
                await openLinkContaining('Statistics and Research');
                for (const statistic of statistics)
                {
                    await openLinkContaining(statistic);
                }
            }
            else
            {
                await openLinkContaining(`${statistics[0]} ${statistics[1]}`);
                await openLinkContaining('Census Information');
                await openLinkContaining(`${statistics[2]} Find information`);
                for (const statistic of statistics.slice(3))
                {
                    await openLinkContaining(statistic);
                }
            }
            await verifySecureStatisticsTopicListing();
        }

        if (research.length > 0 && research[0] !== '- None -')
        {
            await this.testSteps.LogInfo('----- Verifying Secure Market via Research and support -----');
            await this.homePage.navigateToHome();
            await this.homePage.enterContentTitleInSearch(research[0]);
            await this.homePage.clickSearchButton();
            const researchLink = this.page.getByRole('link').filter({
                has: this.page.getByRole('heading', { name: research[0], exact: true })
            });
            await expect(researchLink).toBeVisible();
            await researchLink.click();
            for (const researchTopic of research.slice(1))
            {
                await openLinkContaining(researchTopic);
            }
            await verifySecureStatisticsTopicListing();
        }
    }

    // Unique Feature verification for anonymous users
    async VerifyFeatureCampaignsAsAnon({ edited }: ContentEdited)
    {
        await this.basePage.logOut();
        await this.homePage.homePageURLCheck();

        const feature = this.testData.Feature;
        const title = edited ? feature.titleEdited : feature.title;
        const isPublished = this.testSetUpData.moderationStateForTest.moderationState ===
            this.testSetUpData.validModerationStates.published;

        // await this.testSteps.LogInfo('Verifying feature as anonymous user');
        // await this.homePage.navigateToHome();

        const campaignsHeading = this.page.getByRole('heading', { level: 2, name: 'HSENI Campaigns', exact: true });
        await this.testSteps.LogInfo('Verifying "HSENI Campaigns" heading is visible');
        await expect(campaignsHeading).toBeVisible();

        const cardDeck = this.page.locator(`//h2[normalize-space(.)='HSENI Campaigns']/following-sibling::div[contains(@class,'card-deck')][1]`);

        const cardTitle = cardDeck.locator('h3.card__title > span').filter({ hasText: title });

        if (isPublished)
        {
            await this.testSteps.LogInfo(`Verifying feature "${title}" is published and visible`);
            await this.testSteps.LogInfo(`Verifying feature title "${title}" is visible in an h3 span`);
            await expect(cardTitle).toBeVisible();

            const teaser = edited ? feature.teaserEdited : feature.teaser;
            const card = cardDeck.locator('a.card').filter({
                has: this.page.locator('h3.card__title > span').filter({ hasText: title })
            });

            await this.testSteps.LogInfo('Verifying an image is visible in HSENI Campaigns');
            await expect(cardDeck.locator('img').first()).toBeVisible();

            await this.testSteps.LogInfo(`Verifying feature teaser "${teaser}" is visible`);
            await expect(card.locator('div.card__body p', { hasText: teaser })).toBeVisible();
        }
        else
        {
            await this.testSteps.LogInfo(`Verifying feature "${title}" is unpublished and NOT visible`);
            await expect(cardTitle).toBeHidden();
        }

    }

    async VerifyFeatureDocumentsAsAnon({ edited }: ContentEdited)
    {
        await this.basePage.logOut();
        await this.homePage.homePageURLCheck();

        const feature = this.testData.Feature;
        const title = edited ? feature.titleEdited : feature.title;
        const isPublished = this.testSetUpData.moderationStateForTest.moderationState ===
            this.testSetUpData.validModerationStates.published;

        // await this.testSteps.LogInfo('Verifying feature as anonymous user');
        // await this.homePage.navigateToHome();

        const campaignsHeading = this.page.getByRole('heading', { level: 2, name: 'Our Documents', exact: true });
        await this.testSteps.LogInfo('Verifying "Our Documents" heading is visible');
        await expect(campaignsHeading).toBeVisible();

        const cardDeck = this.page.locator(`//h2[normalize-space(.)='Our Documents']/following-sibling::div[contains(@class,'card-deck')][1]`);

        const cardTitle = cardDeck.locator('h3.card__title > span').filter({ hasText: title });

        if (isPublished)
        {
            await this.testSteps.LogInfo(`Verifying feature "${title}" is published and visible`);
            await this.testSteps.LogInfo(`Verifying feature title "${title}" is visible in an h3 span`);
            await expect(cardTitle).toBeVisible();

            const teaser = edited ? feature.teaserEdited : feature.teaser;
            const card = cardDeck.locator('a.card').filter({
                has: this.page.locator('h3.card__title > span').filter({ hasText: title })
            });

            await this.testSteps.LogInfo('Verifying an image is visible in Our Documents');
            await expect(cardDeck.locator('img').first()).toBeVisible();

            await this.testSteps.LogInfo(`Verifying feature teaser "${teaser}" is visible`);
            await expect(card.locator('div.card__body p', { hasText: teaser })).toBeVisible();
        }
        else
        {
            await this.testSteps.LogInfo(`Verifying feature "${title}" is unpublished and NOT visible`);
            await expect(cardTitle).toBeHidden();
        }

    }

    async VerifyFeatureDocumentsNewsAsAnon({ edited }: ContentEdited)
    {
        await this.basePage.logOut();
        await this.homePage.homePageURLCheck();

        const feature = this.testData.Feature;
        const title = edited ? feature.titleEdited : feature.title;
        const isPublished = this.testSetUpData.moderationStateForTest.moderationState ===
            this.testSetUpData.validModerationStates.published;


        const cardTitle = this.page.locator(`//section[contains(@class,'section--featured-highlights section--featured')]//h3/span[normalize-space(.) = "${title}"]`);


        if (isPublished)
        {
            await this.testSteps.LogInfo(`Verifying feature "${title}" is published and visible`);
            await this.testSteps.LogInfo(`Verifying feature title "${title}" is visible in an h3 span`);
            await expect(cardTitle).toBeVisible();

            const teaser = edited ? feature.teaserEdited : feature.teaser;
            const card = cardTitle.locator('a.card').filter({
                has: this.page.locator('h3.card__title > span').filter({ hasText: title })
            });

            //await expect(this.page.locator(`//span[normalize-space(.)="${title}"]/../../preceding-sibling::div//figcaption[normalize-space(.)= "Testing Image Caption"][preceding-sibling::img]`)).toBeVisible();
        }
        else
        {
            await this.testSteps.LogInfo(`Verifying feature "${title}" is unpublished and NOT visible`);
            await expect(cardTitle).toBeHidden();
        }

    }


}

