import { Page, Locator } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { expect } from '@playwright/test';
import { UserPage } from '../../base-pages/UserPage';
import { CreatePages } from '../../base-pages/CreatePages';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';
import { PreviewPage } from '@poms/base-pages/PreviewPage';

export interface ResearcherRecentProjectSaveData
{
  url: string;
  linkText: string;
}

export interface ResearcherProfileSaveData
{
  researcherTitle: string;
  firstName: string;
  surname: string;
  pronouns: string;
  jobPosition: string;
  jobTitle: string;
  location: string;
  expertiseExperience: string;
  researchInterests: string;
  keywords: string[];
  additionalKeywords: string;
  phdSupervisionsCurrent: string;
  phdSupervisionsTotal: string;
  affiliationsAndAwards: string;
  recentProjects: [
    ResearcherRecentProjectSaveData,
    ResearcherRecentProjectSaveData,
    ResearcherRecentProjectSaveData,
    ResearcherRecentProjectSaveData,
    ResearcherRecentProjectSaveData
  ];
  phone: string;
  mobile: string;
  email: string;
  linkedIn: string;
  facebook: string;
  instagram: string;
  x: string;
  orcid: string;
  researchGate: string;
  googleScholar: string;
  revisionLogMessage: string;
}

export class ResearcherProfileCreatePage
{
  // logging
  private readonly testSteps: TestSteps;

  // pages
  private readonly userPage: UserPage;
  private readonly createPages: CreatePages;
  private readonly previewPage: PreviewPage;

  // locators
  private readonly researcherTitleField: Locator;
  private readonly firstNameField: Locator;
  private readonly surnameField: Locator;
  private readonly pronounsField: Locator;
  private readonly jobPositionField: Locator;
  private readonly jobTitleField: Locator;
  private readonly locationField: Locator;
  private readonly expertiseExperienceField: Locator;
  private readonly researchInterestsField: Locator;
  private readonly keywordsField: Locator;
  private readonly additionalKeywordsField: Locator;
  private readonly phdSupervisionsCurrentField: Locator;
  private readonly phdSupervisionsTotalField: Locator;
  private readonly affiliationsAndAwardsField: Locator;
  private readonly recentProjectURLFields: Locator;
  private readonly recentProjectLinkTextFields: Locator;
  private readonly phoneField: Locator;
  private readonly mobileField: Locator;
  private readonly emailField: Locator;
  private readonly linkedInField: Locator;
  private readonly facebookField: Locator;
  private readonly instagramField: Locator;
  private readonly xField: Locator;
  private readonly orcidField: Locator;
  private readonly researchGateField: Locator;
  private readonly googleScholarField: Locator;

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

    // imported pages
    this.userPage = new UserPage(page, this.testSetUpData);
    this.createPages = new CreatePages(page, this.testSetUpData, this.testData);
    this.previewPage = new PreviewPage(page);

    // locators
    this.researcherTitleField = page.locator('#edit-field-researcher-title-0-value');
    this.firstNameField = page.locator('#edit-field-first-name-0-value');
    this.surnameField = page.locator('#edit-title-0-value');
    this.pronounsField = page.locator('#edit-field-pronouns-0-value');
    this.jobPositionField = page.locator('#edit-field-job-position-0-value');
    this.jobTitleField = page.locator('#edit-field-job-title-0-value');
    this.locationField = page.locator('#edit-field-location');
    this.expertiseExperienceField = page.locator('#edit-field-expertise-experience-0-value');
    this.researchInterestsField = page.locator('#edit-field-research-interests-0-value');
    this.keywordsField = page.locator('#edit-field-keywords');
    this.additionalKeywordsField = page.locator('#edit-field-additional-keywords-0-value');
    this.phdSupervisionsCurrentField = page.locator('#edit-field-phd-supervisions-current-0-value');
    this.phdSupervisionsTotalField = page.locator('#edit-field-phd-supervisions-total-0-value');
    this.affiliationsAndAwardsField = page.locator('#edit-field-affiliations-and-awards-0-value');
    this.recentProjectURLFields = page.locator('input[id^="edit-field-recent-projects-"][id$="-uri"]');
    this.recentProjectLinkTextFields = page.locator('input[id^="edit-field-recent-projects-"][id$="-title"]');
    this.phoneField = page.locator('#edit-field-phone-0-value');
    this.mobileField = page.locator('#edit-field-mobile-0-value');
    this.emailField = page.locator('#edit-field-email-0-value');
    this.linkedInField = page.locator('#edit-field-linkedin-0-value');
    this.facebookField = page.locator('#edit-field-facebook-0-value');
    this.instagramField = page.locator('#edit-field-instagram-0-value');
    this.xField = page.locator('#edit-field-x-0-value');
    this.orcidField = page.locator('#edit-field-orcid-0-value');
    this.researchGateField = page.locator('#edit-field-researchgate-0-value');
    this.googleScholarField = page.locator('#edit-field-google-scholar-0-value');
  }

  // ------------------------ asserts ------------------------

  // check url on create researcher profile page
  async createResearcherProfilePageURLCheck()
  {
    await this.testSteps.LogInfo(`Verifying URL is "${this.testSetUpData.urlForTest.url}/node/add/researcher_profiles"`);
    await expect(this.page).toHaveURL(`${this.testSetUpData.urlForTest.url}/node/add/researcher_profiles`);
  }

  // check url on return to create researcher profile page after doing a preview
  async returnFromPreviewResearcherProfilePageURLCheck()
  {
    await this.testSteps.LogInfo(`Verifying URL is "${this.testSetUpData.urlForTest.url}/node/add/researcher_profiles\\?uuid"`);
    await expect(this.page).toHaveURL(new RegExp(`${this.testSetUpData.urlForTest.url}/node/add/researcher_profiles\\?uuid`));
  }

  // ------------------------ filling researcher profile form ------------------------

  async enterResearcherTitle(researcherTitle: string)
  {
    await this.testSteps.LogInfo(`Entering "${researcherTitle}" into the Title field`);
    await this.researcherTitleField.fill(researcherTitle);
  }

  async enterFirstName(firstName: string)
  {
    await this.testSteps.LogInfo(`Entering "${firstName}" into the First name field`);
    await this.firstNameField.fill(firstName);
  }

  async enterSurname(surname: string)
  {
    await this.testSteps.LogInfo(`Entering "${surname}" into the Surname field`);
    await this.surnameField.fill(surname);
  }

  async enterPronouns(pronouns: string)
  {
    await this.testSteps.LogInfo(`Entering "${pronouns}" into the Pronouns field`);
    await this.pronounsField.fill(pronouns);
  }

  async enterJobPosition(jobPosition: string)
  {
    await this.testSteps.LogInfo(`Entering "${jobPosition}" into the Job position field`);
    await this.jobPositionField.fill(jobPosition);
  }

  async enterJobTitle(jobTitle: string)
  {
    await this.testSteps.LogInfo(`Entering "${jobTitle}" into the Job title field`);
    await this.jobTitleField.fill(jobTitle);
  }

  async selectLocation(location: string)
  {
    await this.testSteps.LogInfo(`Selecting "${location}" from the Location dropdown`);
    await this.locationField.selectOption({ label: location });
  }

  async enterExpertiseExperience(expertiseExperience: string)
  {
    await this.testSteps.LogInfo(`Entering "${expertiseExperience}" into the Expertise/Experience field`);
    await this.expertiseExperienceField.fill(expertiseExperience);
  }

  async enterResearchInterests(researchInterests: string)
  {
    await this.testSteps.LogInfo(`Entering "${researchInterests}" into the Research interests field`);
    await this.researchInterestsField.fill(researchInterests);
  }

  async selectKeywords(keywords: string[])
  {
    await this.testSteps.LogInfo(`Selecting "${keywords.join(', ')}" from the Keywords field`);
    await this.keywordsField.selectOption(keywords.map(keyword => ({ label: keyword })));
  }

  async enterAdditionalKeywords(additionalKeywords: string)
  {
    await this.testSteps.LogInfo(`Entering "${additionalKeywords}" into the Additional keywords field`);
    await this.additionalKeywordsField.fill(additionalKeywords);
  }

  async enterPhdSupervisionsCurrent(phdSupervisionsCurrent: string)
  {
    await this.testSteps.LogInfo(`Entering "${phdSupervisionsCurrent}" into the PhD supervisions (Current) field`);
    await this.phdSupervisionsCurrentField.fill(phdSupervisionsCurrent);
  }

  async enterPhdSupervisionsTotal(phdSupervisionsTotal: string)
  {
    await this.testSteps.LogInfo(`Entering "${phdSupervisionsTotal}" into the PhD supervisions (Total) field`);
    await this.phdSupervisionsTotalField.fill(phdSupervisionsTotal);
  }

  async enterAffiliationsAndAwards(affiliationsAndAwards: string)
  {
    await this.testSteps.LogInfo(`Entering "${affiliationsAndAwards}" into the Affiliations and awards field`);
    await this.affiliationsAndAwardsField.fill(affiliationsAndAwards);
  }

  async enterRecentProjects(recentProjects: ResearcherProfileSaveData['recentProjects'])
  {
    for (const [index, project] of recentProjects.entries())
    {
      await this.testSteps.LogInfo(`Entering recent project ${index + 1}`);
      await this.recentProjectURLFields.nth(index).fill(project.url);
      await this.recentProjectLinkTextFields.nth(index).fill(project.linkText);
    }
  }

  async enterPhone(phone: string)
  {
    await this.testSteps.LogInfo(`Entering "${phone}" into the Phone field`);
    await this.phoneField.fill(phone);
  }

  async enterMobile(mobile: string)
  {
    await this.testSteps.LogInfo(`Entering "${mobile}" into the Mobile field`);
    await this.mobileField.fill(mobile);
  }

  async enterEmail(email: string)
  {
    await this.testSteps.LogInfo(`Entering "${email}" into the Email field`);
    await this.emailField.fill(email);
  }

  async enterLinkedIn(linkedIn: string)
  {
    await this.testSteps.LogInfo(`Entering "${linkedIn}" into the LinkedIn field`);
    await this.linkedInField.fill(linkedIn);
  }

  async enterFacebook(facebook: string)
  {
    await this.testSteps.LogInfo(`Entering "${facebook}" into the Facebook field`);
    await this.facebookField.fill(facebook);
  }

  async enterInstagram(instagram: string)
  {
    await this.testSteps.LogInfo(`Entering "${instagram}" into the Instagram field`);
    await this.instagramField.fill(instagram);
  }

  async enterX(x: string)
  {
    await this.testSteps.LogInfo(`Entering "${x}" into the X field`);
    await this.xField.fill(x);
  }

  async enterOrcid(orcid: string)
  {
    await this.testSteps.LogInfo(`Entering "${orcid}" into the ORCID field`);
    await this.orcidField.fill(orcid);
  }

  async enterResearchGate(researchGate: string)
  {
    await this.testSteps.LogInfo(`Entering "${researchGate}" into the ResearchGate field`);
    await this.researchGateField.fill(researchGate);
  }

  async enterGoogleScholar(googleScholar: string)
  {
    await this.testSteps.LogInfo(`Entering "${googleScholar}" into the Google Scholar field`);
    await this.googleScholarField.fill(googleScholar);
  }

  // ------------------------ actions related to create researcher profile ------------------------

  async fillResearcherProfileForm(data: ResearcherProfileSaveData)
  {
    await this.createResearcherProfilePageURLCheck();
    await this.enterResearcherTitle(data.researcherTitle);
    await this.enterFirstName(data.firstName);
    await this.enterSurname(data.surname);
    await this.enterPronouns(data.pronouns);
    await this.enterJobPosition(data.jobPosition);
    await this.enterJobTitle(data.jobTitle);
    await this.selectLocation(data.location);
    await this.enterExpertiseExperience(data.expertiseExperience);
    await this.enterResearchInterests(data.researchInterests);
    await this.selectKeywords(data.keywords);
    await this.enterAdditionalKeywords(data.additionalKeywords);
    await this.enterPhdSupervisionsCurrent(data.phdSupervisionsCurrent);
    await this.enterPhdSupervisionsTotal(data.phdSupervisionsTotal);
    await this.enterAffiliationsAndAwards(data.affiliationsAndAwards);
    await this.enterRecentProjects(data.recentProjects);
    await this.enterPhone(data.phone);
    await this.enterMobile(data.mobile);
    await this.enterEmail(data.email);
    await this.enterLinkedIn(data.linkedIn);
    await this.enterFacebook(data.facebook);
    await this.enterInstagram(data.instagram);
    await this.enterX(data.x);
    await this.enterOrcid(data.orcid);
    await this.enterResearchGate(data.researchGate);
    await this.enterGoogleScholar(data.googleScholar);
    await this.createPages.enterRevisionLogMessage(data.revisionLogMessage);
  }
}
