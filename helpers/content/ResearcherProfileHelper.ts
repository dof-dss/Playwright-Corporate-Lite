import { Page } from '@playwright/test';
import { BasePage } from '@poms/base-pages/BasePage';
import { AddContentPage } from '@poms/base-pages/AddContentPage';
import { ContentPage } from '@poms/base-pages/ContentPage';
import { CreatePages } from '@poms/base-pages/CreatePages';
import { DeletePage } from '@poms/base-pages/DeletePage';
import { ModerationSideBar } from '@poms/base-pages/ModerationSideBar';
import { PreviewPage } from '@poms/base-pages/PreviewPage';
import { ResearcherProfileCreatePage } from '@poms/content-pages/ResearcherProfile/ResearcherProfileCreatePage';
import { ResearcherProfileEditPage } from '@poms/content-pages/ResearcherProfile/ResearcherProfileEditPage';
import { ResearcherProfileNodePage } from '@poms/content-pages/ResearcherProfile/ResearcherProfileNodePage';
import { TestSetUpData, TestData } from '../../test-data/TestDataObject';

export interface SaveOptions
{
    preview: boolean;
    mandatoryFieldCheck: boolean;
    existingDocumentName?: string;
};

export interface EditSaveOptions
{
    preview: boolean;
    dropoff?: boolean;
    existingDocumentName?: string;
};

export interface DeleteOptions
{
    delete: boolean;
    cancel: boolean;
};

export class ResearcherProfileHelper
{
    private readonly basePage: BasePage;
    private readonly contentPage: ContentPage;
    private readonly addContentPage: AddContentPage;
    private readonly researcherProfileCreatePage: ResearcherProfileCreatePage;
    private readonly researcherProfileEditPage: ResearcherProfileEditPage;
    private readonly researcherProfileNodePage: ResearcherProfileNodePage;
    private readonly moderationSideBar: ModerationSideBar;
    private readonly previewPage: PreviewPage;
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
        this.researcherProfileCreatePage = new ResearcherProfileCreatePage(page, testSetUpData, testData);
        this.researcherProfileEditPage = new ResearcherProfileEditPage(page, testSetUpData, testData);
        this.researcherProfileNodePage = new ResearcherProfileNodePage(page, testSetUpData, testData);
        this.moderationSideBar = new ModerationSideBar(page, testSetUpData, testData);
        this.previewPage = new PreviewPage(page);
        this.createPage = new CreatePages(page, testSetUpData, testData);
        this.deletePage = new DeletePage(page);
    }

    async navigateToCreateResearcherProfile()
    {
        await this.basePage.clickContentLink();
        await this.contentPage.contentPageURLCheck();
        await this.contentPage.clickAddContentButton();
        await this.addContentPage.addContentPageURLCheck();
        await this.addContentPage.selectContent();
    }

    async createResearcherProfile(options: SaveOptions)
    {
        // navigate to create publication
        await this.navigateToCreateResearcherProfile();

        // If we're doing mandatory field check, do not fill form
        if (options?.mandatoryFieldCheck)
        {
            //await this.publicationCreatePage.mandatoryFieldCheck();
        }

        await this.researcherProfileCreatePage.fillResearcherProfileForm(
            {
                researcherTitle: this.testData.ResearcherProfile.researcherTitle,
                firstName: this.testData.ResearcherProfile.firstName,
                surname: this.testData.ResearcherProfile.surname,
                pronouns: this.testData.ResearcherProfile.pronouns,
                jobTitle: this.testData.ResearcherProfile.jobTitle,
                jobPosition: this.testData.ResearcherProfile.jobPosition,
                location: this.testData.ResearcherProfile.location,
                expertiseExperience: this.testData.ResearcherProfile.expertiseExperience,
                researchInterests: this.testData.ResearcherProfile.researchInterests,
                keywords: this.testData.ResearcherProfile.keywords,
                additionalKeywords: this.testData.ResearcherProfile.additionalKeywords,
                phdSupervisionsCurrent: this.testData.ResearcherProfile.phdSupervisionsCurrent,
                phdSupervisionsTotal: this.testData.ResearcherProfile.phdSupervisionsTotal,
                affiliationsAndAwards: this.testData.ResearcherProfile.affiliationsAndAwards,
                recentProjects: this.testData.ResearcherProfile.recentProjects,
                phone: this.testData.ResearcherProfile.phone,
                mobile: this.testData.ResearcherProfile.mobile,
                email: this.testData.ResearcherProfile.email,
                linkedIn: this.testData.ResearcherProfile.linkedIn,
                facebook: this.testData.ResearcherProfile.facebook,
                instagram: this.testData.ResearcherProfile.instagram,
                x: this.testData.ResearcherProfile.x,
                orcid: this.testData.ResearcherProfile.orcid,
                researchGate: this.testData.ResearcherProfile.researchGate,
                googleScholar: this.testData.ResearcherProfile.googleScholar,
                revisionLogMessage: this.testData.ResearcherProfile.revisionLogMessage
            }
        );

        if (options.preview)
        {
            await this.createPage.clickPreviewButton();
            await this.previewPage.performURLCheck();
            await this.researcherProfileNodePage.verifyResearcherProfile();
            await this.previewPage.clickBackToContentEdittingButton();
            await this.researcherProfileCreatePage.returnFromPreviewResearcherProfilePageURLCheck();
        }

        await this.createPage.clickSaveButton();
        await this.researcherProfileNodePage.researcherProfileNodeURLCheck();
        await this.researcherProfileNodePage.verifyResearcherProfile();
    }

    async editResearcherProfile(options: EditSaveOptions)
    {
      // should be on node page already
        await this.researcherProfileNodePage.researcherProfileNodeURLCheck();

        // open moderation sidebar
        await this.moderationSideBar.openModerationSideBar();
        // click edit content
        await this.moderationSideBar.clickEditContentButton();

        if (options.dropoff)
        {
            await this.createPage.clickPreviewButton();
            await this.previewPage.performURLCheck();
            await this.researcherProfileNodePage.verifyResearcherProfile();
            await this.previewPage.clickBackToContentEdittingButton();
            await this.researcherProfileEditPage.returnFromPreviewResearcherProfilePageURLCheck();
        }

         await this.researcherProfileEditPage.editResearcherProfileForm(
            {
                researcherTitle: this.testData.ResearcherProfile.researcherTitleEdited,
                firstName: this.testData.ResearcherProfile.firstNameEdited,
                surname: this.testData.ResearcherProfile.surnameEdited,
                pronouns: this.testData.ResearcherProfile.pronounsEdited,
                jobTitle: this.testData.ResearcherProfile.jobTitleEdited,
                jobPosition: this.testData.ResearcherProfile.jobPositionEdited,
                location: this.testData.ResearcherProfile.locationEdited,
                expertiseExperience: this.testData.ResearcherProfile.expertiseExperienceEdited,
                researchInterests: this.testData.ResearcherProfile.researchInterestsEdited,
                keywords: this.testData.ResearcherProfile.keywordsEdited,
                additionalKeywords: this.testData.ResearcherProfile.additionalKeywordsEdited,
                phdSupervisionsCurrent: this.testData.ResearcherProfile.phdSupervisionsCurrentEdited,
                phdSupervisionsTotal: this.testData.ResearcherProfile.phdSupervisionsTotalEdited,
                affiliationsAndAwards: this.testData.ResearcherProfile.affiliationsAndAwardsEdited,
                recentProjects: this.testData.ResearcherProfile.recentProjectsEdited,
                phone: this.testData.ResearcherProfile.phoneEdited,
                mobile: this.testData.ResearcherProfile.mobileEdited,
                email: this.testData.ResearcherProfile.emailEdited,
                linkedIn: this.testData.ResearcherProfile.linkedInEdited,
                facebook: this.testData.ResearcherProfile.facebookEdited,
                instagram: this.testData.ResearcherProfile.instagramEdited,
                x: this.testData.ResearcherProfile.xEdited,
                orcid: this.testData.ResearcherProfile.orcidEdited,
                researchGate: this.testData.ResearcherProfile.researchGateEdited,
                googleScholar: this.testData.ResearcherProfile.googleScholarEdited,
                revisionLogMessage: this.testData.ResearcherProfile.revisionLogMessageEdited
            }
        );

         // setting test set up data to new title
        this.testSetUpData.contentTitleforTest.contentTitle = this.testData.ResearcherProfile.surnameEdited;

         //Selecting the save as type
        await this.createPage.chooseSaveAsType();
        
        if (options.preview)
        {
            await this.createPage.clickPreviewButton();
            await this.previewPage.performURLCheck();
            await this.researcherProfileNodePage.verifyEditedResearcherProfile();
            await this.previewPage.clickBackToContentEdittingButton();
            await this.researcherProfileEditPage.returnFromPreviewResearcherProfilePageURLCheck();
        }

        await this.createPage.clickSaveButton();
        await this.researcherProfileNodePage.researcherProfileNodeURLCheck();
        await this.researcherProfileNodePage.verifyEditedResearcherProfile();
    }

    async deleteResearcherProfile(options: DeleteOptions)
    {
        if (options.delete === options.cancel)
        {
            throw new Error('Choose either delete or cancel for the researcher profile.');
        }

        await this.researcherProfileNodePage.researcherProfileNodeURLCheck();
        await this.moderationSideBar.openModerationSideBar();
        await this.moderationSideBar.clickDeleteButton();

        if (options.delete)
        {
            await this.deletePage.clickDelete();
            await this.deletePage.deleteNodeCofirmationCheck();
            const surname = this.testSetUpData.contentTitleforTest.contentTitle;
            await this.contentPage.confirmContentDoesNotExist(surname);
            this.testSetUpData.moderationStateForTest.moderationState = this.testSetUpData.validModerationStates.deleted;
        }
        else
        {
            await this.deletePage.clickCancel();
            await this.researcherProfileNodePage.researcherProfileNodeURLCheck();
        }
    }
}
