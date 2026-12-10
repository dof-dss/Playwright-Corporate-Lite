import { Page, Locator } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { expect } from '@playwright/test';
import { UserPage } from '../../base-pages/UserPage';
import { CreatePages } from '../../base-pages/CreatePages';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';
import { PreviewPage } from '@poms/base-pages/PreviewPage';
import { ResearcherRecentProjectSaveData } from './ResearcherProfileCreatePage';

export interface ResearcherProfileEditSaveData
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

export class ResearcherProfileEditPage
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

  // check url on edit researcher profile page
  async editResearcherProfilePageURLCheck()
  {
    await this.testSteps.LogInfo('Verifying URL contains "/edit"');
    await expect(this.page).toHaveURL(/\/edit/);
  }

  // check url on return to edit researcher profile page after doing a preview
  async returnFromPreviewResearcherProfilePageURLCheck()
  {
    await this.testSteps.LogInfo('Verifying URL contains "/node/.+/edit\\?uuid"');
    await expect(this.page).toHaveURL(new RegExp('/node/.+/edit\\?uuid'));
  }

  // ------------------------ editing researcher profile form ------------------------

  async editResearcherTitle(researcherTitle: string)
  {
    await this.testSteps.LogInfo(`Entering "${researcherTitle}" into the Title field`);
    await this.researcherTitleField.fill(researcherTitle);
  }

  async editFirstName(firstName: string)
  {
    await this.testSteps.LogInfo(`Entering "${firstName}" into the First name field`);
    await this.firstNameField.fill(firstName);
  }

  async editSurname(surname: string)
  {
    await this.testSteps.LogInfo(`Entering "${surname}" into the Surname field`);
    await this.surnameField.fill(surname);
  }

  async editPronouns(pronouns: string)
  {
    await this.testSteps.LogInfo(`Entering "${pronouns}" into the Pronouns field`);
    await this.pronounsField.fill(pronouns);
  }

  async editJobPosition(jobPosition: string)
  {
    await this.testSteps.LogInfo(`Entering "${jobPosition}" into the Job position field`);
    await this.jobPositionField.fill(jobPosition);
  }

  async editJobTitle(jobTitle: string)
  {
    await this.testSteps.LogInfo(`Entering "${jobTitle}" into the Job title field`);
    await this.jobTitleField.fill(jobTitle);
  }

  async editLocation(location: string)
  {
    await this.testSteps.LogInfo(`Selecting "${location}" from the Location dropdown`);
    await this.locationField.selectOption({ label: location });
  }

  async editExpertiseExperience(expertiseExperience: string)
  {
    await this.testSteps.LogInfo(`Entering "${expertiseExperience}" into the Expertise/Experience field`);
    await this.expertiseExperienceField.fill(expertiseExperience);
  }

  async editResearchInterests(researchInterests: string)
  {
    await this.testSteps.LogInfo(`Entering "${researchInterests}" into the Research interests field`);
    await this.researchInterestsField.fill(researchInterests);
  }

  async editKeywords(keywords: string[])
  {
    await this.testSteps.LogInfo(`Selecting "${keywords.join(', ')}" from the Keywords field`);
    await this.keywordsField.selectOption(keywords.map(keyword => ({ label: keyword })));
  }

  async editAdditionalKeywords(additionalKeywords: string)
  {
    await this.testSteps.LogInfo(`Entering "${additionalKeywords}" into the Additional keywords field`);
    await this.additionalKeywordsField.fill(additionalKeywords);
  }

  async editPhdSupervisionsCurrent(phdSupervisionsCurrent: string)
  {
    await this.testSteps.LogInfo(`Entering "${phdSupervisionsCurrent}" into the PhD supervisions (Current) field`);
    await this.phdSupervisionsCurrentField.fill(phdSupervisionsCurrent);
  }

  async editPhdSupervisionsTotal(phdSupervisionsTotal: string)
  {
    await this.testSteps.LogInfo(`Entering "${phdSupervisionsTotal}" into the PhD supervisions (Total) field`);
    await this.phdSupervisionsTotalField.fill(phdSupervisionsTotal);
  }

  async editAffiliationsAndAwards(affiliationsAndAwards: string)
  {
    await this.testSteps.LogInfo(`Entering "${affiliationsAndAwards}" into the Affiliations and awards field`);
    await this.affiliationsAndAwardsField.fill(affiliationsAndAwards);
  }

  async editRecentProjects(recentProjects: ResearcherProfileEditSaveData['recentProjects'])
  {
    for (const [index, project] of recentProjects.entries())
    {
      await this.testSteps.LogInfo(`Editing recent project ${index + 1}`);
      await this.recentProjectURLFields.nth(index).fill(project.url);
      await this.recentProjectLinkTextFields.nth(index).fill(project.linkText);
    }
  }

  async editPhone(phone: string)
  {
    await this.testSteps.LogInfo(`Entering "${phone}" into the Phone field`);
    await this.phoneField.fill(phone);
  }

  async editMobile(mobile: string)
  {
    await this.testSteps.LogInfo(`Entering "${mobile}" into the Mobile field`);
    await this.mobileField.fill(mobile);
  }

  async editEmail(email: string)
  {
    await this.testSteps.LogInfo(`Entering "${email}" into the Email field`);
    await this.emailField.fill(email);
  }

  async editLinkedIn(linkedIn: string)
  {
    await this.testSteps.LogInfo(`Entering "${linkedIn}" into the LinkedIn field`);
    await this.linkedInField.fill(linkedIn);
  }

  async editFacebook(facebook: string)
  {
    await this.testSteps.LogInfo(`Entering "${facebook}" into the Facebook field`);
    await this.facebookField.fill(facebook);
  }

  async editInstagram(instagram: string)
  {
    await this.testSteps.LogInfo(`Entering "${instagram}" into the Instagram field`);
    await this.instagramField.fill(instagram);
  }

  async editX(x: string)
  {
    await this.testSteps.LogInfo(`Entering "${x}" into the X field`);
    await this.xField.fill(x);
  }

  async editOrcid(orcid: string)
  {
    await this.testSteps.LogInfo(`Entering "${orcid}" into the ORCID field`);
    await this.orcidField.fill(orcid);
  }

  async editResearchGate(researchGate: string)
  {
    await this.testSteps.LogInfo(`Entering "${researchGate}" into the ResearchGate field`);
    await this.researchGateField.fill(researchGate);
  }

  async editGoogleScholar(googleScholar: string)
  {
    await this.testSteps.LogInfo(`Entering "${googleScholar}" into the Google Scholar field`);
    await this.googleScholarField.fill(googleScholar);
  }

  // ------------------------ actions related to edit researcher profile ------------------------

  async editResearcherProfileForm(data: ResearcherProfileEditSaveData)
  {
    await this.editResearcherProfilePageURLCheck();
    await this.editResearcherTitle(data.researcherTitle);
    await this.editFirstName(data.firstName);
    await this.editSurname(data.surname);
    await this.editPronouns(data.pronouns);
    await this.editJobPosition(data.jobPosition);
    await this.editJobTitle(data.jobTitle);
    await this.editLocation(data.location);
    await this.editExpertiseExperience(data.expertiseExperience);
    await this.editResearchInterests(data.researchInterests);
    await this.editKeywords(data.keywords);
    await this.editAdditionalKeywords(data.additionalKeywords);
    await this.editPhdSupervisionsCurrent(data.phdSupervisionsCurrent);
    await this.editPhdSupervisionsTotal(data.phdSupervisionsTotal);
    await this.editAffiliationsAndAwards(data.affiliationsAndAwards);
    await this.editRecentProjects(data.recentProjects);
    await this.editPhone(data.phone);
    await this.editMobile(data.mobile);
    await this.editEmail(data.email);
    await this.editLinkedIn(data.linkedIn);
    await this.editFacebook(data.facebook);
    await this.editInstagram(data.instagram);
    await this.editX(data.x);
    await this.editOrcid(data.orcid);
    await this.editResearchGate(data.researchGate);
    await this.editGoogleScholar(data.googleScholar);
    await this.createPages.enterRevisionLogMessage(data.revisionLogMessage);
  }
}
