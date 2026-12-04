import { Page } from '@playwright/test';
import { BasePage } from '@poms/base-pages/BasePage';
import { ContentPage } from '@poms/base-pages/ContentPage';
import { AddContentPage } from '@poms/base-pages/AddContentPage';
import { CreatePages } from '@poms/base-pages/CreatePages';
import { DeletePage } from '@poms/base-pages/DeletePage';
import { ModerationSideBar } from '@poms/base-pages/ModerationSideBar';
import { PreviewPage } from '@poms/base-pages/PreviewPage';
import { RevisionPage } from '@poms/base-pages/RevisionPage';
import { SecureMarketCreatePage } from '@poms/content-pages/SecureMarket/SecureMarketCreatePage';
import { SecureMarketEditPage } from '@poms/content-pages/SecureMarket/SecureMarketEditPage';
import { SecureMarketNodePage } from '@poms/content-pages/SecureMarket/SecureMarketNodePage';
import { SecureMarketsComparePage } from '@poms/content-pages/SecureMarket/SecureMarketsComparePage';
import { TestSetUpData, TestData } from '../../test-data/TestDataObject';

export interface SecureMarketSaveOptions
{
    preview: boolean;
    mandatoryFieldCheck: boolean;
}

export interface SecureMarketEditOptions
{
    preview: boolean;
    dropoff?: boolean;
}

export interface SecureMarketDeleteOptions
{
    delete: boolean;
    cancel: boolean;
}

export class SecureMarketHelper
{
    private readonly basePage: BasePage;
    private readonly contentPage: ContentPage;
    private readonly addContentPage: AddContentPage;
    private readonly secureMarketCreatePage: SecureMarketCreatePage;
    private readonly secureMarketEditPage: SecureMarketEditPage;
    private readonly secureMarketNodePage: SecureMarketNodePage;
    private readonly secureMarketsComparePage: SecureMarketsComparePage;
    private readonly moderationSideBar: ModerationSideBar;
    private readonly previewPage: PreviewPage;
    private readonly revisionPage: RevisionPage;
    private readonly createPage: CreatePages;
    private readonly deletePage: DeletePage;

    constructor(
        page: Page,
        private readonly testSetUpData: typeof TestSetUpData,
        private readonly testData: typeof TestData
    )
    {
        this.basePage = new BasePage(page, testSetUpData);
        this.contentPage = new ContentPage(page, testSetUpData);
        this.addContentPage = new AddContentPage(page, testSetUpData);
        this.secureMarketCreatePage = new SecureMarketCreatePage(page, testSetUpData, testData);
        this.secureMarketEditPage = new SecureMarketEditPage(page, testSetUpData, testData);
        this.secureMarketNodePage = new SecureMarketNodePage(page, testSetUpData, testData);
        this.secureMarketsComparePage = new SecureMarketsComparePage(page, testSetUpData, testData);
        this.moderationSideBar = new ModerationSideBar(page, testSetUpData, testData);
        this.previewPage = new PreviewPage(page);
        this.revisionPage = new RevisionPage(page);
        this.createPage = new CreatePages(page, testSetUpData, testData);
        this.deletePage = new DeletePage(page);
    }

    async navigateToCreateSecureMarket()
    {
        await this.basePage.clickContentLink();
        await this.contentPage.contentPageURLCheck();
        await this.contentPage.clickAddContentButton();
        // await this.addContentPage.addContentPageURLCheck();
        // await this.addContentPage.selectContent();
    }

    async createSecureMarket(options: SecureMarketSaveOptions)
    {
        await this.navigateToCreateSecureMarket();

        if (options.mandatoryFieldCheck)
        {
            await this.secureMarketCreatePage.mandatoryFieldCheck();
        }

        await this.secureMarketCreatePage.fillSecureMarketForm({
            secureMarketTitle: this.testData.SecureMarket.title,
            revisionLogMessage: this.testData.SecureMarket.revisionlog,
            secureMarketSummary: this.testData.SecureMarket.summary,
            secureMarketBody: this.testData.SecureMarket.body,
            publishedDate: this.testData.SecureMarket.publishedDate,
            publicationSeries: this.testData.SecureMarket.publicationSeries,
            publicationTypes: this.testData.SecureMarket.publicationTypes,
            statistics: this.testData.Publication.statistics,
            research: this.testData.Publication.research,
            externalPublicationURL: this.testData.SecureMarket.externalPublication,
            externalPublicationLinkText: this.testData.SecureMarket.linkText,
        });



        await this.createPage.chooseSaveAsType();

        if (options.preview)
        {
            await this.createPage.clickPreviewButton();
            await this.previewPage.performURLCheck();
            await this.secureMarketNodePage.verifySecureMarket();
            await this.previewPage.clickBackToContentEdittingButton();
            await this.secureMarketCreatePage.returnFromPreviewSecureMarketPageURLCheck();
        }

        await this.createPage.clickSaveButton();
        this.testSetUpData.contentTitleforTest.contentTitle = this.testData.SecureMarket.title;
        await this.secureMarketNodePage.secureMarketNodeURLCheck();
        await this.secureMarketNodePage.verifySecureMarket();
    }

    async editSecureMarket(options: SecureMarketEditOptions)
    {
        await this.secureMarketNodePage.secureMarketNodeURLCheck();
        await this.moderationSideBar.openModerationSideBar();
        await this.moderationSideBar.clickEditContentButton();

        if (options.dropoff)
        {
            await this.createPage.clickPreviewButton();
            await this.previewPage.performURLCheck();
            await this.secureMarketNodePage.verifySecureMarket();
            await this.previewPage.clickBackToContentEdittingButton();
            await this.secureMarketEditPage.returnFromPreviewSecureMarketPageURLCheck();
        }

        await this.secureMarketEditPage.editSecureMarketForm({
            secureMarketTitle: this.testData.SecureMarket.titleEdited,
            revisionLogMessage: this.testData.SecureMarket.revisionlogEdited,
            secureMarketSummary: this.testData.SecureMarket.summaryEdited,
            secureMarketBody: this.testData.SecureMarket.bodyEdited,
            publishedDate: this.testData.SecureMarket.publishedDateEdited,
            publicationSeries: this.testData.SecureMarket.publicationSeries,
            publicationTypes: this.testData.SecureMarket.publicationTypesEdited,
            statistics: this.testData.Publication.statisticsEdited,
            research: this.testData.Publication.researchEdited,
            externalPublicationURL: this.testData.SecureMarket.externalPublicationEdited,
            externalPublicationLinkText: this.testData.SecureMarket.linkTextEdited,
        });

        // setting test set up data to new title
        this.testSetUpData.contentTitleforTest.contentTitle = this.testData.SecureMarket.titleEdited;

        await this.createPage.chooseSaveAsType();

        if (options.preview)
        {
            await this.createPage.clickPreviewButton();
            await this.previewPage.performURLCheck();
            await this.secureMarketNodePage.verifyEditedSecureMarket();
            await this.previewPage.clickBackToContentEdittingButton();
            await this.secureMarketEditPage.returnFromPreviewSecureMarketPageURLCheck();
        }

        await this.createPage.clickSaveButton();
        await this.secureMarketNodePage.secureMarketNodeURLCheck();
        await this.secureMarketNodePage.verifyEditedSecureMarket();
    }


    async deleteSecureMarket(options: SecureMarketDeleteOptions)
    {

        // should be on node page already
        await this.secureMarketNodePage.secureMarketNodeURLCheck();
        // open moderation sidebar
        await this.moderationSideBar.openModerationSideBar();
        // click edit content
        await this.moderationSideBar.clickDeleteButton();

        if (options.delete === true)
        {
            await this.deletePage.clickDelete();
            await this.deletePage.deleteNodeCofirmationCheck();
            await this.contentPage.confirmContentDoesNotExist(this.testSetUpData.contentTitleforTest.contentTitle);
            // test moderation state updated to deleted 
            this.testSetUpData.moderationStateForTest.moderationState = this.testSetUpData.validModerationStates.deleted;
        }
        else if (options.cancel === true)
        {
            await this.deletePage.clickCancel();
            await this.secureMarketNodePage.secureMarketNodeURLCheck();
        }
    }

     // create Publication method
    async createExternalLinkPublication()
    {
        // navigate to create publication
        await this.navigateToCreateSecureMarket();

        // complete publication form using isolated test data 
        await this.secureMarketCreatePage.fillExternalLinkSecureMarketForm({
             secureMarketTitle: this.testData.SecureMarket.title,
            revisionLogMessage: this.testData.SecureMarket.revisionlog,
            secureMarketSummary: this.testData.SecureMarket.summary,
            secureMarketBody: this.testData.SecureMarket.body,
            publishedDate: this.testData.SecureMarket.publishedDate,
            publicationSeries: this.testData.SecureMarket.publicationSeries,
            publicationTypes: this.testData.SecureMarket.publicationTypes,
            statistics: this.testData.Publication.statistics,
            research: this.testData.Publication.research,
            externalPublicationURL: this.testData.SecureMarket.externalPublication,
            externalPublicationLinkText: this.testData.SecureMarket.linkText,
        });

        //Selecting the save as type
        await this.createPage.chooseSaveAsType();

        // Save and verify
        await this.createPage.clickSaveButton();
        await this.secureMarketNodePage.secureMarketNodeURLCheck();
        await this.secureMarketNodePage.verifyExternalLinkSecureMarket();
    }

    // create Publication method
    async editExternalLinkSecureMarket()
    {
        await this.secureMarketNodePage.secureMarketNodeURLCheck();
        await this.moderationSideBar.openModerationSideBar();
        await this.moderationSideBar.clickEditContentButton();

        // complete publication form using isolated test data 
        await this.secureMarketEditPage.editExternalLinkSecureMarketForm({
             secureMarketTitle: this.testData.SecureMarket.titleEdited,
            revisionLogMessage: this.testData.SecureMarket.revisionlogEdited,
            secureMarketSummary: this.testData.SecureMarket.summaryEdited,
            secureMarketBody: this.testData.SecureMarket.bodyEdited,
            publishedDate: this.testData.SecureMarket.publishedDateEdited,
            publicationSeries: this.testData.SecureMarket.publicationSeries,
            publicationTypes: this.testData.SecureMarket.publicationTypesEdited,
            statistics: this.testData.Publication.statisticsEdited,
            research: this.testData.Publication.researchEdited,
            externalPublicationURL: this.testData.SecureMarket.externalPublicationEdited,
            externalPublicationLinkText: this.testData.SecureMarket.linkTextEdited,
        });

        // updating title 
        this.testSetUpData.contentTitleforTest.contentTitle = this.testData.SecureMarket.titleEdited;

        //Selecting the save as type
        await this.createPage.chooseSaveAsType();

        // Save and verify
        await this.createPage.clickSaveButton();
        await this.secureMarketNodePage.secureMarketNodeURLCheck();
        await this.secureMarketNodePage.verifyEditedExternalLinkSecureMarket();
    }
}
