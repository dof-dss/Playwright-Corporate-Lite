import { Page } from '@playwright/test';
import { BasePage } from '@poms/base-pages/BasePage';
import { ContentPage } from '@poms/base-pages/ContentPage';
import { AddContentPage } from '@poms/base-pages/AddContentPage';
import { CreatePages } from '@poms/base-pages/CreatePages';
import { DeletePage } from '@poms/base-pages/DeletePage';
import { ModerationSideBar } from '@poms/base-pages/ModerationSideBar';
import { PreviewPage } from '@poms/base-pages/PreviewPage';
import { RevisionPage } from '@poms/base-pages/RevisionPage';
import { SecureStatisticsCreatePage } from '@poms/content-pages/SecureStatistics/SecureStatisticsCreatePage';
import { SecureStatisticsEditPage } from '@poms/content-pages/SecureStatistics/SecureStatisticsEditPage';
import { SecureStatisticsNodePage } from '@poms/content-pages/SecureStatistics/SecureStatisticsNodePage';
import { SecureStatisticsComparePage } from '@poms/content-pages/SecureStatistics/SecureStatisticsComparePage';
import { TestSetUpData, TestData } from '../../test-data/TestDataObject';

export interface SecureStatisticsSaveOptions
{
    preview: boolean;
    mandatoryFieldCheck: boolean;
}

export interface SecureStatisticsEditOptions
{
    preview: boolean;
    dropoff?: boolean;
}

export interface SecureStatisticsDeleteOptions
{
    delete: boolean;
    cancel: boolean;
}

export class SecureStatisticsHelper
{
    private readonly basePage: BasePage;
    private readonly contentPage: ContentPage;
    private readonly addContentPage: AddContentPage;
    private readonly SecureStatisticsCreatePage: SecureStatisticsCreatePage;
    private readonly SecureStatisticsEditPage: SecureStatisticsEditPage;
    private readonly SecureStatisticsNodePage: SecureStatisticsNodePage;
    private readonly SecureStatisticsComparePage: SecureStatisticsComparePage;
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
        this.SecureStatisticsCreatePage = new SecureStatisticsCreatePage(page, testSetUpData, testData);
        this.SecureStatisticsEditPage = new SecureStatisticsEditPage(page, testSetUpData, testData);
        this.SecureStatisticsNodePage = new SecureStatisticsNodePage(page, testSetUpData, testData);
        this.SecureStatisticsComparePage = new SecureStatisticsComparePage(page, testSetUpData, testData);
        this.moderationSideBar = new ModerationSideBar(page, testSetUpData, testData);
        this.previewPage = new PreviewPage(page);
        this.revisionPage = new RevisionPage(page);
        this.createPage = new CreatePages(page, testSetUpData, testData);
        this.deletePage = new DeletePage(page);
    }

    async navigateToCreateSecureStatistics()
    {
        await this.basePage.clickContentLink();
        await this.contentPage.contentPageURLCheck();
        await this.contentPage.clickAddContentButton();
        // await this.addContentPage.addContentPageURLCheck();
        // await this.addContentPage.selectContent();
    }

    async createSecureStatistics(options: SecureStatisticsSaveOptions)
    {
        await this.navigateToCreateSecureStatistics();

        if (options.mandatoryFieldCheck)
        {
            await this.SecureStatisticsCreatePage.mandatoryFieldCheck();
        }

        await this.SecureStatisticsCreatePage.fillSecureStatisticsForm({
            SecureStatisticsTitle: this.testData.SecureStatistics.title,
            revisionLogMessage: this.testData.SecureStatistics.revisionlog,
            SecureStatisticsSummary: this.testData.SecureStatistics.summary,
            SecureStatisticsBody: this.testData.SecureStatistics.body,
            publishedDate: this.testData.SecureStatistics.publishedDate,
            publicationSeries: this.testData.SecureStatistics.publicationSeries,
            publicationTypes: this.testData.SecureStatistics.publicationTypes,
            statistics: this.testData.Publication.statistics,
            research: this.testData.Publication.research,
            externalPublicationURL: this.testData.SecureStatistics.externalPublication,
            externalPublicationLinkText: this.testData.SecureStatistics.linkText,
        });



        await this.createPage.chooseSaveAsType();

        if (options.preview)
        {
            await this.createPage.clickPreviewButton();
            await this.previewPage.performURLCheck();
            await this.SecureStatisticsNodePage.verifySecureStatistics();
            await this.previewPage.clickBackToContentEdittingButton();
            await this.SecureStatisticsCreatePage.returnFromPreviewSecureStatisticsPageURLCheck();
        }

        await this.createPage.clickSaveButton();
        this.testSetUpData.contentTitleforTest.contentTitle = this.testData.SecureStatistics.title;
        await this.SecureStatisticsNodePage.SecureStatisticsNodeURLCheck();
        await this.SecureStatisticsNodePage.verifySecureStatistics();
    }

    async editSecureStatistics(options: SecureStatisticsEditOptions)
    {
        await this.SecureStatisticsNodePage.SecureStatisticsNodeURLCheck();
        await this.moderationSideBar.openModerationSideBar();
        await this.moderationSideBar.clickEditContentButton();

        if (options.dropoff)
        {
            await this.createPage.clickPreviewButton();
            await this.previewPage.performURLCheck();
            await this.SecureStatisticsNodePage.verifySecureStatistics();
            await this.previewPage.clickBackToContentEdittingButton();
            await this.SecureStatisticsEditPage.returnFromPreviewSecureStatisticsPageURLCheck();
        }

        await this.SecureStatisticsEditPage.editSecureStatisticsForm({
            SecureStatisticsTitle: this.testData.SecureStatistics.titleEdited,
            revisionLogMessage: this.testData.SecureStatistics.revisionlogEdited,
            SecureStatisticsSummary: this.testData.SecureStatistics.summaryEdited,
            SecureStatisticsBody: this.testData.SecureStatistics.bodyEdited,
            publishedDate: this.testData.SecureStatistics.publishedDateEdited,
            publicationSeries: this.testData.SecureStatistics.publicationSeries,
            publicationTypes: this.testData.SecureStatistics.publicationTypesEdited,
            statistics: this.testData.Publication.statisticsEdited,
            research: this.testData.Publication.researchEdited,
            externalPublicationURL: this.testData.SecureStatistics.externalPublicationEdited,
            externalPublicationLinkText: this.testData.SecureStatistics.linkTextEdited,
        });

        // setting test set up data to new title
        this.testSetUpData.contentTitleforTest.contentTitle = this.testData.SecureStatistics.titleEdited;

        await this.createPage.chooseSaveAsType();

        if (options.preview)
        {
            await this.createPage.clickPreviewButton();
            await this.previewPage.performURLCheck();
            await this.SecureStatisticsNodePage.verifyEditedSecureStatistics();
            await this.previewPage.clickBackToContentEdittingButton();
            await this.SecureStatisticsEditPage.returnFromPreviewSecureStatisticsPageURLCheck();
        }

        await this.createPage.clickSaveButton();
        await this.SecureStatisticsNodePage.SecureStatisticsNodeURLCheck();
        await this.SecureStatisticsNodePage.verifyEditedSecureStatistics();
    }


    async deleteSecureStatistics(options: SecureStatisticsDeleteOptions)
    {

        // should be on node page already
        await this.SecureStatisticsNodePage.SecureStatisticsNodeURLCheck();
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
            await this.SecureStatisticsNodePage.SecureStatisticsNodeURLCheck();
        }
    }

     // create Publication method
    async createExternalLinkPublication()
    {
        // navigate to create publication
        await this.navigateToCreateSecureStatistics();

        // complete publication form using isolated test data 
        await this.SecureStatisticsCreatePage.fillExternalLinkSecureStatisticsForm({
             SecureStatisticsTitle: this.testData.SecureStatistics.title,
            revisionLogMessage: this.testData.SecureStatistics.revisionlog,
            SecureStatisticsSummary: this.testData.SecureStatistics.summary,
            SecureStatisticsBody: this.testData.SecureStatistics.body,
            publishedDate: this.testData.SecureStatistics.publishedDate,
            publicationSeries: this.testData.SecureStatistics.publicationSeries,
            publicationTypes: this.testData.SecureStatistics.publicationTypes,
            statistics: this.testData.Publication.statistics,
            research: this.testData.Publication.research,
            externalPublicationURL: this.testData.SecureStatistics.externalPublication,
            externalPublicationLinkText: this.testData.SecureStatistics.linkText,
        });

        //Selecting the save as type
        await this.createPage.chooseSaveAsType();

        // Save and verify
        await this.createPage.clickSaveButton();
        await this.SecureStatisticsNodePage.SecureStatisticsNodeURLCheck();
        await this.SecureStatisticsNodePage.verifyExternalLinkSecureStatistics();
    }

    // create Publication method
    async editExternalLinkSecureStatistics()
    {
        await this.SecureStatisticsNodePage.SecureStatisticsNodeURLCheck();
        await this.moderationSideBar.openModerationSideBar();
        await this.moderationSideBar.clickEditContentButton();

        // complete publication form using isolated test data 
        await this.SecureStatisticsEditPage.editExternalLinkSecureStatisticsForm({
             SecureStatisticsTitle: this.testData.SecureStatistics.titleEdited,
            revisionLogMessage: this.testData.SecureStatistics.revisionlogEdited,
            SecureStatisticsSummary: this.testData.SecureStatistics.summaryEdited,
            SecureStatisticsBody: this.testData.SecureStatistics.bodyEdited,
            publishedDate: this.testData.SecureStatistics.publishedDateEdited,
            publicationSeries: this.testData.SecureStatistics.publicationSeries,
            publicationTypes: this.testData.SecureStatistics.publicationTypesEdited,
            statistics: this.testData.Publication.statisticsEdited,
            research: this.testData.Publication.researchEdited,
            externalPublicationURL: this.testData.SecureStatistics.externalPublicationEdited,
            externalPublicationLinkText: this.testData.SecureStatistics.linkTextEdited,
        });

        // updating title 
        this.testSetUpData.contentTitleforTest.contentTitle = this.testData.SecureStatistics.titleEdited;

        //Selecting the save as type
        await this.createPage.chooseSaveAsType();

        // Save and verify
        await this.createPage.clickSaveButton();
        await this.SecureStatisticsNodePage.SecureStatisticsNodeURLCheck();
        await this.SecureStatisticsNodePage.verifyEditedExternalLinkSecureStatistics();
    }
}
