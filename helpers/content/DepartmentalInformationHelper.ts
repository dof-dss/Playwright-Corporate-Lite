import { Page } from '@playwright/test';
import { BasePage } from '@poms/base-pages/BasePage';
import { ContentPage } from '@poms/base-pages/ContentPage';
import { AddContentPage } from '@poms/base-pages/AddContentPage';
import { CreatePages } from '@poms/base-pages/CreatePages';
import { DeletePage } from '@poms/base-pages/DeletePage';
import { ModerationSideBar } from '@poms/base-pages/ModerationSideBar';
import { PreviewPage } from '@poms/base-pages/PreviewPage';
import { DepartmentalInformationCreatePage } from '@poms/content-pages/DepartmentalInformation/DepartmentalInformationCreatePage';
import { DepartmentalInformationEditPage } from '@poms/content-pages/DepartmentalInformation/DepartmentalInformationEditPage';
import { DepartmentalInformationNodePage } from '@poms/content-pages/DepartmentalInformation/DepartmentalInformationNodePage';
import { TestSetUpData, TestData } from '../../test-data/TestDataObject';

export interface SaveOptions
{
    preview: boolean;
    mandatoryFieldCheck: boolean;
}

export interface EditSaveOptions
{
    preview: boolean;
    dropoff?: boolean;
}

export interface DeleteOptions
{
    delete: boolean;
    cancel: boolean;
}

export class DepartmentalInformationHelper
{
    private readonly basePage: BasePage;
    private readonly contentPage: ContentPage;
    private readonly addContentPage: AddContentPage;
    private readonly createPage: DepartmentalInformationCreatePage;
    private readonly editPage: DepartmentalInformationEditPage;
    private readonly nodePage: DepartmentalInformationNodePage;
    private readonly moderationSideBar: ModerationSideBar;
    private readonly previewPage: PreviewPage;
    private readonly createPages: CreatePages;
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
        this.createPage = new DepartmentalInformationCreatePage(page, testSetUpData, testData);
        this.editPage = new DepartmentalInformationEditPage(page, testSetUpData, testData);
        this.nodePage = new DepartmentalInformationNodePage(page, testSetUpData, testData);
        this.moderationSideBar = new ModerationSideBar(page, testSetUpData, testData);
        this.previewPage = new PreviewPage(page);
        this.createPages = new CreatePages(page, testSetUpData, testData);
        this.deletePage = new DeletePage(page);
    }

    async navigateToCreateDepartmentalInformation()
    {
        this.testSetUpData.contentTypeforTest.contentType = this.testSetUpData.validContentTypeList.deptinfo;
        this.testSetUpData.contentTitleforTest.contentTitle = this.testData.DepartmentalInformation.title;
        await this.basePage.clickContentLink();
        await this.contentPage.contentPageURLCheck();
        await this.contentPage.clickAddContentButton();
        await this.addContentPage.addContentPageURLCheck();
        await this.addContentPage.selectContent();
        await this.createPage.createDepartmentalInformationPageURLCheck();
    }

    async createDepartmentalInformation(options: SaveOptions)
    {
        await this.navigateToCreateDepartmentalInformation();
        if (options.mandatoryFieldCheck)
        {
            await this.createPage.mandatoryFieldCheck();
        }

        const data = this.testData.DepartmentalInformation;
        await this.createPage.fillDepartmentalInformationForm({
            departmentalInformationTitle: data.title,
            revisionLogMessage: data.revisionlog,
            managementAndStructure: data.managementAndStructure,
            accessToInformation: data.accessToInformation,
            contactInformation: data.contactInformation,
            addressSearch: data.addressSearch,
            addressResult: data.addressResult,
            socialURL: data.socialURL
        });
        await this.createPages.chooseSaveAsType();

        if (options.preview)
        {
            await this.createPages.clickPreviewButton();
            await this.previewPage.performURLCheck();
            await this.nodePage.verifyDepartmentalInformation();
            await this.previewPage.clickBackToContentEdittingButton();
            await this.createPage.returnFromPreviewDepartmentalInformationPageURLCheck();
        }

        await this.createPages.clickSaveButton();
        await this.nodePage.departmentalInformationNodeURLCheck();
        await this.nodePage.verifyDepartmentalInformation();
    }

    async editDepartmentalInformation(options: EditSaveOptions)
    {
        await this.nodePage.departmentalInformationNodeURLCheck();
        await this.moderationSideBar.openModerationSideBar();
        await this.moderationSideBar.clickEditContentButton();

        if (options.dropoff)
        {
            await this.createPages.clickPreviewButton();
            await this.previewPage.performURLCheck();
            await this.nodePage.verifyDepartmentalInformation();
            await this.previewPage.clickBackToContentEdittingButton();
            await this.editPage.returnFromPreviewDepartmentalInformationPageURLCheck();
        }

        const data = this.testData.DepartmentalInformation;
        await this.editPage.editDepartmentalInformationForm({
            departmentalInformationTitle: data.titleEdited,
            revisionLogMessage: data.revisionlogEdited,
            managementAndStructure: data.managementAndStructureEdited,
            accessToInformation: data.accessToInformationEdited,
            contactInformation: data.contactInformationEdited,
            addressSearch: data.addressSearchEdited,
            addressResult: data.addressResultEdited,
            socialURL: data.socialURLEdited
        });
        this.testSetUpData.contentTitleforTest.contentTitle = data.titleEdited;
        await this.createPages.chooseSaveAsType();

        if (options.preview)
        {
            await this.createPages.clickPreviewButton();
            await this.previewPage.performURLCheck();
            await this.nodePage.verifyEditedDepartmentalInformation();
            await this.previewPage.clickBackToContentEdittingButton();
            await this.editPage.returnFromPreviewDepartmentalInformationPageURLCheck();
        }

        await this.createPages.clickSaveButton();
        await this.nodePage.departmentalInformationNodeURLCheck();
        await this.nodePage.verifyEditedDepartmentalInformation();
    }

    async deleteDepartmentalInformation(options: DeleteOptions)
    {
        if (options.delete === options.cancel)
        {
            throw new Error('Choose either delete or cancel for departmental information.');
        }

        await this.nodePage.departmentalInformationNodeURLCheck();
        await this.moderationSideBar.openModerationSideBar();
        await this.moderationSideBar.clickDeleteButton();
        if (options.delete)
        {
            await this.deletePage.clickDelete();
            await this.deletePage.deleteNodeCofirmationCheck();
            await this.contentPage.confirmContentDoesNotExist(this.testSetUpData.contentTitleforTest.contentTitle);
            this.testSetUpData.moderationStateForTest.moderationState = this.testSetUpData.validModerationStates.deleted;
        }
        else
        {
            await this.deletePage.clickCancel();
            await this.nodePage.departmentalInformationNodeURLCheck();
        }
    }
}
