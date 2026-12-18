import { Page } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { expect } from '@playwright/test';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';

export class ResearcherProfileNodePage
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

    // check url after saving researcher profile
    async researcherProfileNodeURLCheck()
    {
        // escapeRegex removes all white space and replaces with '-', where '-' already exists and surrounded by 
        // white space it will just remove surrounding white space and converts all characters to lower case.
        const escapeRegex = (value: string) => value.trim().replace(/\s*-\s*/g, '-').replace(/\s+/g, '-').toLowerCase();

        await this.testSteps.LogInfo(`Verifying URL path is /researcher/${escapeRegex(this.testSetUpData.contentTitleforTest.contentTitle)} with optional -suffix and optional trailing path, or is /node/.+`);
        await expect(this.page).toHaveURL(
            new RegExp(`(?:${this.testSetUpData.urlForTest.url}/researcher/${escapeRegex(this.testSetUpData.contentTitleforTest.contentTitle)}(?:-[^/]+)?(?:/.*)?$)|(?:/node/.+)`)
        );
    }

    // -------------------- Verify Researcher Profile methods --------------------

    // verify researcher profile method
    async verifyResearcherProfile()
    {
        // verify full name
        const fullName = [this.testData.ResearcherProfile.researcherTitle, this.testData.ResearcherProfile.firstName, this.testData.ResearcherProfile.surname]
            .filter(name => name?.trim())
            .join(' ');

        await this.testSteps.LogInfo(`Verifying researcher profile name "${fullName}" is visible`);
        await expect(this.page.getByRole('heading', { level: 1 })).toHaveText(fullName);

        // verify pronouns
        await this.testSteps.LogInfo(`Verifying pronouns "${this.testData.ResearcherProfile.pronouns}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.pronouns, { exact: true })).toBeVisible();

        // verify job title
        await this.testSteps.LogInfo(`Verifying job title "${this.testData.ResearcherProfile.jobTitle}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.jobTitle, { exact: true })).toBeVisible();

        // verify job position
        await this.testSteps.LogInfo(`Verifying job position "${this.testData.ResearcherProfile.jobPosition}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.jobPosition, { exact: true })).toBeVisible();

        // verify location
        await this.testSteps.LogInfo(`Verifying location "${this.testData.ResearcherProfile.location}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.location, { exact: true })).toBeVisible();

        // verify expertise experience
        await this.testSteps.LogInfo(`Verifying expertise experience "${this.testData.ResearcherProfile.expertiseExperience}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.expertiseExperience, { exact: true })).toBeVisible();

        // verify research interests
        await this.testSteps.LogInfo(`Verifying research interests "${this.testData.ResearcherProfile.researchInterests}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.researchInterests, { exact: true })).toBeVisible();

        // verify affiliations and awards
        await this.testSteps.LogInfo(`Verifying affiliations and awards "${this.testData.ResearcherProfile.affiliationsAndAwards}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.affiliationsAndAwards, { exact: true })).toBeVisible();

        // verify phone
        await this.testSteps.LogInfo(`Verifying phone "${this.testData.ResearcherProfile.phone}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.phone, { exact: true })).toBeVisible();

        // verify mobile
        await this.testSteps.LogInfo(`Verifying mobile "${this.testData.ResearcherProfile.mobile}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.mobile, { exact: true })).toBeVisible();

        // verify email
        await this.testSteps.LogInfo(`Verifying email "${this.testData.ResearcherProfile.email}" is visible`);
        const emailLink = this.page.getByRole('link', { name: this.testData.ResearcherProfile.email, exact: true });
        await expect(emailLink).toBeVisible();
        await expect(emailLink).toHaveAttribute('href', `mailto:${this.testData.ResearcherProfile.email}`);

        // verify ORCID
        if (this.testData.ResearcherProfile.orcid)
        {
            await this.testSteps.LogInfo(`Verifying ORCID "${this.testData.ResearcherProfile.orcid}" is visible`);
            const orcidLink = this.page.getByRole('link', { name: this.testData.ResearcherProfile.orcid});
            await expect(orcidLink).toBeVisible();
            await expect(orcidLink).toHaveAttribute('href', `https://orcid.org/${this.testData.ResearcherProfile.orcid}`);
        }

        // verify social media profiles
        await this.testSteps.LogInfo('Verifying social media profiles');
        if (this.testData.ResearcherProfile.linkedIn)
        {
            await expect(this.page.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', this.testData.ResearcherProfile.linkedIn);
        }

        if (this.testData.ResearcherProfile.facebook)
        {
            await expect(this.page.getByRole('link', { name: /Facebook/ })).toHaveAttribute('href', this.testData.ResearcherProfile.facebook);
        }

        if (this.testData.ResearcherProfile.instagram)
        {
            await expect(this.page.getByRole('link', { name: /Instagram/ })).toHaveAttribute('href', this.testData.ResearcherProfile.instagram);
        }

        if (this.testData.ResearcherProfile.x)
        {
            await expect(this.page.getByRole('link', { name: /X/ })).toHaveAttribute('href', this.testData.ResearcherProfile.x);
        }

        if (this.testData.ResearcherProfile.researchGate)
        {
            await expect(this.page.getByRole('link', { name: /ResearchGate/ })).toHaveAttribute('href', this.testData.ResearcherProfile.researchGate);
        }

        if (this.testData.ResearcherProfile.googleScholar)
        {
            await expect(this.page.getByRole('link', { name: /Google Scholar/ })).toHaveAttribute('href', this.testData.ResearcherProfile.googleScholar);
        }
    }

    // verify edited researcher profile method
    async verifyEditedResearcherProfile()
    {
        // verify full name
        const fullName = [this.testData.ResearcherProfile.researcherTitleEdited, this.testData.ResearcherProfile.firstNameEdited, this.testData.ResearcherProfile.surnameEdited]
            .filter(name => name?.trim())
            .join(' ');

        await this.testSteps.LogInfo(`Verifying researcher profile edited name "${fullName}" is visible`);
        await expect(this.page.getByRole('heading', { level: 1, exact: true })).toHaveText(fullName);

        // verify pronouns
        await this.testSteps.LogInfo(`Verifying edited pronouns "${this.testData.ResearcherProfile.pronounsEdited}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.pronounsEdited, { exact: true })).toBeVisible();
        await this.testSteps.LogInfo(`Verifying pronouns "${this.testData.ResearcherProfile.pronouns}" is NOT visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.pronouns, { exact: true })).toBeHidden();

        // verify job title
        await this.testSteps.LogInfo(`Verifying edited job title "${this.testData.ResearcherProfile.jobTitleEdited}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.jobTitleEdited, { exact: true })).toBeVisible();

        // verify job position
        await this.testSteps.LogInfo(`Verifying edited job position "${this.testData.ResearcherProfile.jobPositionEdited}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.jobPositionEdited, { exact: true })).toBeVisible();

        // verify location
        await this.testSteps.LogInfo(`Verifying edited location "${this.testData.ResearcherProfile.locationEdited}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.locationEdited, { exact: true })).toBeVisible();

        // verify expertise experience
        await this.testSteps.LogInfo(`Verifying edited expertise experience "${this.testData.ResearcherProfile.expertiseExperienceEdited}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.expertiseExperienceEdited, { exact: true })).toBeVisible();

        // verify research interests
        await this.testSteps.LogInfo(`Verifying edited research interests "${this.testData.ResearcherProfile.researchInterestsEdited}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.researchInterestsEdited, { exact: true })).toBeVisible();

        // verify affiliations and awards
        await this.testSteps.LogInfo(`Verifying edited affiliations and awards "${this.testData.ResearcherProfile.affiliationsAndAwardsEdited}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.affiliationsAndAwardsEdited, { exact: true })).toBeVisible();

        // verify phone
        await this.testSteps.LogInfo(`Verifying edited phone "${this.testData.ResearcherProfile.phoneEdited}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.phoneEdited, { exact: true })).toBeVisible();

        // verify mobile
        await this.testSteps.LogInfo(`Verifying edited mobile "${this.testData.ResearcherProfile.mobileEdited}" is visible`);
        await expect(this.page.getByText(this.testData.ResearcherProfile.mobileEdited, { exact: true })).toBeVisible();

        // verify email
        await this.testSteps.LogInfo(`Verifying edited email "${this.testData.ResearcherProfile.emailEdited}" is visible`);
        const emailLink = this.page.getByRole('link', { name: this.testData.ResearcherProfile.emailEdited, exact: true });
        await expect(emailLink).toBeVisible();
        await expect(emailLink).toHaveAttribute('href', `mailto:${this.testData.ResearcherProfile.emailEdited}`);

        // verify ORCID
        if (this.testData.ResearcherProfile.orcidEdited)
        {
            await this.testSteps.LogInfo(`Verifying edited ORCID "${this.testData.ResearcherProfile.orcidEdited}" is visible`);
            const orcidLink = this.page.getByRole('link', { name: this.testData.ResearcherProfile.orcidEdited});
            await expect(orcidLink).toBeVisible();
            await expect(orcidLink).toHaveAttribute('href', `https://orcid.org/${this.testData.ResearcherProfile.orcidEdited}`);
        }

        // verify social media profiles
        await this.testSteps.LogInfo('Verifying edited social media profiles');
        if (this.testData.ResearcherProfile.linkedInEdited)
        {
            await expect(this.page.getByRole('link', { name: /LinkedIn/ })).toHaveAttribute('href', this.testData.ResearcherProfile.linkedInEdited);
        }

        if (this.testData.ResearcherProfile.facebookEdited)
        {
            await expect(this.page.getByRole('link', { name: /Facebook/ })).toHaveAttribute('href', this.testData.ResearcherProfile.facebookEdited);
        }

        if (this.testData.ResearcherProfile.instagramEdited)
        {
            await expect(this.page.getByRole('link', { name: /Instagram/ })).toHaveAttribute('href', this.testData.ResearcherProfile.instagramEdited);
        }

        if (this.testData.ResearcherProfile.xEdited)
        {
            await expect(this.page.getByRole('link', { name: /X/ })).toHaveAttribute('href', this.testData.ResearcherProfile.xEdited);
        }

        if (this.testData.ResearcherProfile.researchGateEdited)
        {
            await expect(this.page.getByRole('link', { name: /ResearchGate/ })).toHaveAttribute('href', this.testData.ResearcherProfile.researchGateEdited);
        }

        if (this.testData.ResearcherProfile.googleScholarEdited)
        {
            await expect(this.page.getByRole('link', { name: /Google Scholar/ })).toHaveAttribute('href', this.testData.ResearcherProfile.googleScholarEdited);
        }
    }
}
