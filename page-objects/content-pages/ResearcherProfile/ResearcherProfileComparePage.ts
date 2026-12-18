import { Page, expect } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';

export class ResearcherProfileComparePage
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

    // check url for researcher profile compare page
    async researcherProfileComparePageURLCheck()
    {
        // escapeRegex removes all white space and replaces with '-', where '-' already exists and surrounded by 
        // white space it will just remove surrounding white space and converts all characters to lower case.
        const escapeRegex = (value: string) => value.trim().replace(/\s*-\s*/g, '-').replace(/\s+/g, '-').toLowerCase();

        await this.testSteps.LogInfo(`Verifying URL path is /researcher/${escapeRegex(this.testSetUpData.contentTitleforTest.contentTitle)} with optional -suffix and optional trailing path, or is /node/.+`);
        await expect(this.page).toHaveURL(
            new RegExp(`(?:${this.testSetUpData.urlForTest.url}/researcher/${escapeRegex(this.testSetUpData.contentTitleforTest.contentTitle)}(?:-[^/]+)?(?:/.*)?$)|(?:/node/.+)`)
        );
    }

    // -------------------- Verify Researcher Profile Compare methods --------------------

    // verify researcher profile when being compared method
    async verifyCompareResearcherProfile()
    {
        // -------------------- FIRST NAME --------------------
        const firstNameField = this.page.locator('span.researcher-firs');
        await this.testSteps.LogInfo('Verifying original first name "Automated New" has been removed');
        await expect(firstNameField.locator('del')).toContainText('New');

        await this.testSteps.LogInfo('Verifying edited first name "Automated Edited" has been added');
        await expect(firstNameField.locator('ins')).toContainText('Edited');

        // -------------------- SURNAME --------------------
        const surnameField = this.page.locator('span.researcher-surname');
        await this.testSteps.LogInfo('Verifying original surname "Surname Researcher New" has been removed');
        await expect(surnameField.locator('del')).toContainText('New');

        await this.testSteps.LogInfo('Verifying edited surname "Surname Researcher Edited" has been added');
        await expect(surnameField.locator('ins')).toContainText('Edited');

        // -------------------- PRONOUNS --------------------
        const pronounsField = this.page.locator('//div[contains(@class, "field-pronouns")]');
        await this.testSteps.LogInfo('Verifying original pronouns "He/Him" has been removed');
        await expect(pronounsField.locator('del')).toContainText('He/Him');

        await this.testSteps.LogInfo('Verifying edited pronouns "She/Her" has been added');
        await expect(pronounsField.locator('ins')).toContainText('She/Her');

        // -------------------- JOB TITLE --------------------
        const jobTitleField = this.page.locator('//div[contains(@class, "field-job-title")]');
        await this.testSteps.LogInfo('Verifying original job title "Researcher" has been removed');
        await expect(jobTitleField.locator('del')).toContainText('Researcher');

        await this.testSteps.LogInfo('Verifying edited job title "Researcher Edited" has been added');
        await expect(jobTitleField.locator('ins')).toContainText('Researcher Edited');

        // -------------------- JOB POSITION --------------------
        const jobPositionField = this.page.locator('//div[contains(@class, "field-job-position")]');
        await this.testSteps.LogInfo('Verifying original job position "Lead scientist" has been removed');
        await expect(jobPositionField.locator('del')).toContainText('Lead scientist');

        await this.testSteps.LogInfo('Verifying edited job position "Lead scientist Edited" has been added');
        await expect(jobPositionField.locator('ins')).toContainText('Lead scientist Edited');

        // -------------------- LOCATION --------------------
        const locationField = this.page.locator('//div[contains(@class, "field-location")]');
        await this.testSteps.LogInfo('Verifying original location "AFBI site" has been removed');
        await expect(locationField.locator('del')).toContainText('AFBI site');

        await this.testSteps.LogInfo('Verifying edited location "Ship" has been added');
        await expect(locationField.locator('ins')).toContainText('Ship');

        // -------------------- EXPERTISE / EXPERIENCE --------------------
        const expertiseField = this.page.locator('//div[contains(@class, "field-expertise-experience")]');
        await this.testSteps.LogInfo('Verifying original expertise experience "Original expertise and experience" has been removed');
        await expect(expertiseField.locator('del')).toContainText('Original expertise and experience');

        await this.testSteps.LogInfo('Verifying edited expertise experience "Edited expertise and experience" has been added');
        await expect(expertiseField.locator('ins')).toContainText('Edited expertise and experience');

        // -------------------- RESEARCH INTERESTS --------------------
        const researchInterestsField = this.page.locator('//div[contains(@class, "field-research-interests")]');
        await this.testSteps.LogInfo('Verifying original research interests "Original research interests" has been removed');
        await expect(researchInterestsField.locator('del')).toContainText('Original research interests');

        await this.testSteps.LogInfo('Verifying edited research interests "Edited research interests" has been added');
        await expect(researchInterestsField.locator('ins')).toContainText('Edited research interests');

        // -------------------- AFFILIATIONS & AWARDS --------------------
        const affiliationsField = this.page.locator('//div[contains(@class, "field-affiliations-and-awards")]');
        await this.testSteps.LogInfo('Verifying original affiliations and awards "Original affiliations and awards" has been removed');
        await expect(affiliationsField.locator('del')).toContainText('Original affiliations and awards');

        await this.testSteps.LogInfo('Verifying edited affiliations and awards "Edited affiliations and awards" has been added');
        await expect(affiliationsField.locator('ins')).toContainText('Edited affiliations and awards');

        // -------------------- PHONE --------------------
        const phoneField = this.page.locator('//div[contains(@class, "field-phone")]');
        await this.testSteps.LogInfo('Verifying original phone "+441111111111" has been removed');
        await expect(phoneField.locator('del')).toContainText('+441111111111');

        await this.testSteps.LogInfo('Verifying edited phone "+442222222222" has been added');
        await expect(phoneField.locator('ins')).toContainText('+442222222222');

        // -------------------- MOBILE --------------------
        const mobileField = this.page.locator('//div[contains(@class, "field-mobile")]');
        await this.testSteps.LogInfo('Verifying original mobile "+447111111111" has been removed');
        await expect(mobileField.locator('del')).toContainText('+447111111111');

        await this.testSteps.LogInfo('Verifying edited mobile "+447222222222" has been added');
        await expect(mobileField.locator('ins')).toContainText('+447222222222');

        // -------------------- EMAIL --------------------
        const emailField = this.page.locator('//div[contains(@class, "field-email")]');
        await this.testSteps.LogInfo('Verifying original email "researcher@example.com" has been removed');
        await expect(emailField.locator('del a')).toHaveAttribute('href', 'mailto:researcher@example.com');

        await this.testSteps.LogInfo('Verifying edited email "researcher-edited@example.com" has been added');
        await expect(emailField.locator('ins a')).toHaveAttribute('href', 'mailto:researcher-edited@example.com');

        // -------------------- ORCID --------------------
        const orcidField = this.page.locator('//div[contains(@class, "field-orcid")]');
        await this.testSteps.LogInfo('Verifying original ORCID "1234567812345678" has been removed');
        await expect(orcidField.locator('del a')).toHaveAttribute('href', 'https://orcid.org/1234567812345678');

        await this.testSteps.LogInfo('Verifying edited ORCID "8765432187654321" has been added');
        await expect(orcidField.locator('ins a')).toHaveAttribute('href', 'https://orcid.org/8765432187654321');

        // -------------------- SOCIAL MEDIA PROFILES --------------------
        // LinkedIn
        await this.testSteps.LogInfo('Verifying original LinkedIn "https://www.linkedin.com/example" has been removed');
        await expect(this.page.locator('//div[contains(@class, "field-linkedin")]//del//a')).toHaveAttribute('href', 'https://www.linkedin.com/example');

        await this.testSteps.LogInfo('Verifying edited LinkedIn "https://www.linkedin.com/example-edited" has been added');
        await expect(this.page.locator('//div[contains(@class, "field-linkedin")]//ins//a')).toHaveAttribute('href', 'https://www.linkedin.com/example-edited');

        // Facebook
        await this.testSteps.LogInfo('Verifying original Facebook "https://www.facebook.com/example" has been removed');
        await expect(this.page.locator('//div[contains(@class, "field-facebook")]//del//a')).toHaveAttribute('href', 'https://www.facebook.com/example');

        await this.testSteps.LogInfo('Verifying edited Facebook "https://www.facebook.com/example-edited" has been added');
        await expect(this.page.locator('//div[contains(@class, "field-facebook")]//ins//a')).toHaveAttribute('href', 'https://www.facebook.com/example-edited');

        // Instagram
        await this.testSteps.LogInfo('Verifying original Instagram "https://www.instagram.com/example" has been removed');
        await expect(this.page.locator('//div[contains(@class, "field-instagram")]//del//a')).toHaveAttribute('href', 'https://www.instagram.com/example');

        await this.testSteps.LogInfo('Verifying edited Instagram "https://www.instagram.com/example-edited" has been added');
        await expect(this.page.locator('//div[contains(@class, "field-instagram")]//ins//a')).toHaveAttribute('href', 'https://www.instagram.com/example-edited');

        // X (Twitter)
        await this.testSteps.LogInfo('Verifying original X "https://x.com/example" has been removed');
        await expect(this.page.locator('//div[contains(@class, "field-x")]//del//a')).toHaveAttribute('href', 'https://x.com/example');

        await this.testSteps.LogInfo('Verifying edited X "https://x.com/example-edited" has been added');
        await expect(this.page.locator('//div[contains(@class, "field-x")]//ins//a')).toHaveAttribute('href', 'https://x.com/example-edited');

        // ResearchGate
        await this.testSteps.LogInfo('Verifying original ResearchGate "https://www.researchgate.net/profile/example" has been removed');
        await expect(this.page.locator('//div[contains(@class, "field-researchgate")]//del//a')).toHaveAttribute('href', 'https://www.researchgate.net/profile/example');

        await this.testSteps.LogInfo('Verifying edited ResearchGate "https://www.researchgate.net/profile/example-edited" has been added');
        await expect(this.page.locator('//div[contains(@class, "field-researchgate")]//ins//a')).toHaveAttribute('href', 'https://www.researchgate.net/profile/example-edited');

        // Google Scholar
        await this.testSteps.LogInfo('Verifying original Google Scholar "https://scholar.google.com/example" has been removed');
        await expect(this.page.locator('//div[contains(@class, "field-google-scholar")]//del//a')).toHaveAttribute('href', 'https://scholar.google.com/example');

        await this.testSteps.LogInfo('Verifying edited Google Scholar "https://scholar.google.com/example-edited" has been added');
        await expect(this.page.locator('//div[contains(@class, "field-google-scholar")]//ins//a')).toHaveAttribute('href', 'https://scholar.google.com/example-edited');
    }
}
