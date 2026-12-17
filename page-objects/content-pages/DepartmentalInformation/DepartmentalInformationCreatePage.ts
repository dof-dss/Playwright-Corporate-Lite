import { Page, Locator } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { CKEditor } from '../../base-pages/CKEditor';
import { expect } from '@playwright/test';
import { UserPage } from '../../base-pages/UserPage';
import { CreatePages } from '../../base-pages/CreatePages';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';
import { PreviewPage } from '@poms/base-pages/PreviewPage';
import { DepartmentalInformationNodePage } from './DepartmentalInformationNodePage';

export interface DepartmentalInformationSaveData
{
  departmentalInformationTitle: string;
  revisionLogMessage: string;
  managementAndStructure: string;
  accessToInformation: string;
  contactInformation: string;
  addressSearch: string;
  addressResult: string;
  socialURL: string;
}

export class DepartmentalInformationCreatePage
{
  // logging
  private readonly testSteps: TestSteps;

  // pages
  private readonly ckeditor: CKEditor;
  private readonly userPage: UserPage;
  private readonly createPages: CreatePages;
  private readonly previewPage: PreviewPage;
  private readonly departmentalInformationNodePage: DepartmentalInformationNodePage;

  // locators
  private readonly departmentalInformationTitleField: Locator;
  private readonly twitterURLField: Locator;
  private readonly facebookURLField: Locator;
  private readonly youtubeURLField: Locator;
  private readonly flickrURLField: Locator;
  private readonly linkedinURLField: Locator;
  private readonly rssURLField: Locator;

  // error messages
  private readonly titleFieldIsRequired: Locator;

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
    this.ckeditor = new CKEditor(page, this.testSetUpData, testData);
    this.previewPage = new PreviewPage(page);
    this.departmentalInformationNodePage = new DepartmentalInformationNodePage(page, this.testSetUpData, this.testData);

    // locators
    this.departmentalInformationTitleField = page.locator('#edit-title-0-value');
    this.twitterURLField = page.locator('#edit-field-twitter-url-0-uri');
    this.facebookURLField = page.locator('#edit-field-facebook-url-0-uri');
    this.youtubeURLField = page.locator('#edit-field-youtube-url-0-uri');
    this.flickrURLField = page.locator('#edit-field-flickr-url-0-uri');
    this.linkedinURLField = page.locator('#edit-field-linkedin-url-0-uri');
    this.rssURLField = page.locator('#edit-field-rss-url-0-uri');

    // Error messages
    this.titleFieldIsRequired = page.getByText("Title field is required.");
  }

  // ------------------------ asserts ------------------------

  // check url on create departmental information page
  async createDepartmentalInformationPageURLCheck()
  {
    await this.testSteps.LogInfo(`Verifying URL is "${this.testSetUpData.urlForTest.url}/node/add/department_management"`);
    await expect(this.page).toHaveURL(`${this.testSetUpData.urlForTest.url}/node/add/department_management`);
  }

  // check url on return to create departmental information page after doing a preview 
  async returnFromPreviewDepartmentalInformationPageURLCheck()
  {
    await this.testSteps.LogInfo(`Verifying URL is "${this.testSetUpData.urlForTest.url}/node/add/department_management\\?uuid"`);
    await expect(this.page).toHaveURL(new RegExp(`${this.testSetUpData.urlForTest.url}/node/add/department_management\\?uuid`));
  }


  // ------------------------ filling departmental information form ------------------------

  // enter departmental information title 
  async enterDepartmentalInformationTitle(departmentalInformationTitle: string)
  {
    await this.testSteps.LogInfo(`Entering "${departmentalInformationTitle}" into the Title field`);
    await this.departmentalInformationTitleField.fill(departmentalInformationTitle);
  }

  async selectAddress(addressSearch: string, addressResult: string)
  {
    await this.testSteps.LogInfo(`Searching for "${addressSearch}" and selecting "${addressResult}"`);
    const addressField = this.page.getByRole('searchbox', { name: 'Enter Address' });
    await addressField.click();
    await addressField.pressSequentially(addressSearch);
    await this.page.waitForTimeout(1000);
    await this.page.getByText(addressResult,  { exact: true }).click();
  }

  // enter twitter URL
  async enterTwitterURL(twitterURL: string)
  {
    await this.testSteps.LogInfo(`Entering "${twitterURL}" into the Twitter URL field`);
    await this.twitterURLField.fill(twitterURL);
  }

  // enter facebook URL
  async enterFacebookURL(facebookURL: string)
  {
    await this.testSteps.LogInfo(`Entering "${facebookURL}" into the Facebook URL field`);
    await this.facebookURLField.fill(facebookURL);
  }

  // enter youtube URL
  async enterYoutubeURL(youtubeURL: string)
  {
    await this.testSteps.LogInfo(`Entering "${youtubeURL}" into the YouTube URL field`);
    await this.youtubeURLField.fill(youtubeURL);
  }

  async enterFlickrURL(flickrURL: string)
  {
    await this.testSteps.LogInfo(`Entering "${flickrURL}" into the Flickr URL field`);
    await this.flickrURLField.fill(flickrURL);
  }

  // enter linkedin URL
  async enterLinkedinURL(linkedinURL: string)
  {
    await this.testSteps.LogInfo(`Entering "${linkedinURL}" into the LinkedIn URL field`);
    await this.linkedinURLField.fill(linkedinURL);
  }

  // enter rss URL
  async enterRssURL(rssURL: string)
  {
    await this.testSteps.LogInfo(`Entering "${rssURL}" into the RSS URL field`);
    await this.rssURLField.fill(rssURL);
  }


  // ------------------------ actions related to create departmental information  ------------------------

  // Mandatory Field Check departmental information
  async mandatoryFieldCheck()
  {
    await this.testSteps.LogInfo('Performing mandatory field check');
    await this.createPages.clickSaveButton();
    await expect(this.titleFieldIsRequired).toBeVisible();
  }

  // fill in departmental information form elements - title, social media links, management and structure, contact information etc
  async fillDepartmentalInformationForm(data: DepartmentalInformationSaveData)
  {
    await this.createDepartmentalInformationPageURLCheck();
    await this.enterDepartmentalInformationTitle(data.departmentalInformationTitle);
    await this.createPages.enterRevisionLogMessage(data.revisionLogMessage);
    await this.enterTwitterURL(data.socialURL);
    await this.enterFacebookURL(data.socialURL);
    await this.enterYoutubeURL(data.socialURL);
    await this.enterFlickrURL(data.socialURL);
    await this.enterLinkedinURL(data.socialURL);
    await this.ckeditor.enterCKEditorManagementAndStructure(data.managementAndStructure);
    await this.ckeditor.enterCKEditorAccessToInformation(data.accessToInformation);
    await this.ckeditor.enterCKEditorContactInformation(data.contactInformation);
    await this.page.waitForTimeout(1000);
    await this.selectAddress(data.addressSearch, data.addressResult);
    await this.page.waitForTimeout(1000);
  }
}
