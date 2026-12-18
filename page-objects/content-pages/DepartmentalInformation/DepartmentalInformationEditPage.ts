import { Page, Locator } from '@playwright/test';
import { TestSteps } from '@poms/base-pages/TestSteps';
import { CKEditor } from '../../base-pages/CKEditor';
import { expect } from '@playwright/test';
import { UserPage } from '../../base-pages/UserPage';
import { CreatePages } from '../../base-pages/CreatePages';
import { TestSetUpData, TestData } from '../../../test-data/TestDataObject';
import { PreviewPage } from '@poms/base-pages/PreviewPage';
import { DepartmentalInformationNodePage } from './DepartmentalInformationNodePage';

export interface DepartmentalInformationEditSaveData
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

export class DepartmentalInformationEditPage
{
  // logging
  private readonly testSteps: TestSteps;

  // pages
  readonly ckeditor: CKEditor;
  readonly userPage: UserPage;
  readonly createPages: CreatePages;
  readonly previewPage: PreviewPage;
  readonly departmentalInformationNodePage: DepartmentalInformationNodePage;

  // locators
  private readonly departmentalInformationTitleField: Locator;
  private readonly twitterURLField: Locator;
  private readonly facebookURLField: Locator;
  private readonly youtubeURLField: Locator;
  private readonly flickrURLField: Locator;
  private readonly linkedinURLField: Locator;
  private readonly rssURLField: Locator;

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
  }

  // ------------------------ asserts ------------------------

  // check url on edit departmental information page
  async editDepartmentalInformationPageURLCheck()
  {
    await this.testSteps.LogInfo('Verifying URL contains "edit"');
    await expect(this.page).toHaveURL(/\/edit/);
  }

  // check url on return to edit departmental information page after doing a preview 
  async returnFromPreviewDepartmentalInformationPageURLCheck()
  {
    await this.testSteps.LogInfo('Verifying URL contains "/node/.+/edit\\?uuid"');
    await expect(this.page).toHaveURL(new RegExp('/node/.+/edit\\?uuid'));
  }

  // ------------------------ filling departmental information form ------------------------

  // edit departmental information title 
  async editDepartmentalInformationTitle(departmentalInformationTitle: string)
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
    await this.page.getByText(addressResult, { exact: true }).click();
  }

  // edit twitter URL
  async editTwitterURL(twitterURL: string)
  {
    await this.testSteps.LogInfo(`Entering "${twitterURL}" into the Twitter URL field`);
    await this.twitterURLField.fill(twitterURL);
  }

  // edit facebook URL
  async editFacebookURL(facebookURL: string)
  {
    await this.testSteps.LogInfo(`Entering "${facebookURL}" into the Facebook URL field`);
    await this.facebookURLField.fill(facebookURL);
  }

  // edit youtube URL
  async editYoutubeURL(youtubeURL: string)
  {
    await this.testSteps.LogInfo(`Entering "${youtubeURL}" into the YouTube URL field`);
    await this.youtubeURLField.fill(youtubeURL);
  }

  async editFlickrURL(flickrURL: string)
  {
    await this.testSteps.LogInfo(`Entering "${flickrURL}" into the Flickr URL field`);
    await this.flickrURLField.fill(flickrURL);
  }

  // edit linkedin URL
  async editLinkedinURL(linkedinURL: string)
  {
    await this.testSteps.LogInfo(`Entering "${linkedinURL}" into the LinkedIn URL field`);
    await this.linkedinURLField.fill(linkedinURL);
  }

  // edit rss URL
  async editRssURL(rssURL: string)
  {
    await this.testSteps.LogInfo(`Entering "${rssURL}" into the RSS URL field`);
    await this.rssURLField.fill(rssURL);
  }

  // ------------------------ actions related to edit departmental information  ------------------------

  // fill in departmental information form elements - title, social media links, management and structure, contact information etc
  async editDepartmentalInformationForm(data: DepartmentalInformationEditSaveData)
  {
    await this.editDepartmentalInformationPageURLCheck();
    await this.editDepartmentalInformationTitle(data.departmentalInformationTitle);
    await this.createPages.enterRevisionLogMessage(data.revisionLogMessage);
    await this.editTwitterURL(data.socialURL);
    await this.editFacebookURL(data.socialURL);
    await this.editYoutubeURL(data.socialURL);
    await this.editFlickrURL(data.socialURL);
    await this.editLinkedinURL(data.socialURL);
    await this.ckeditor.enterCKEditorManagementAndStructure(data.managementAndStructure);
    await this.ckeditor.enterCKEditorAccessToInformation(data.accessToInformation);
    await this.ckeditor.enterCKEditorContactInformation(data.contactInformation);
    await this.page.waitForTimeout(1000);
    await this.selectAddress(data.addressSearch, data.addressResult);
    await this.page.waitForTimeout(1000);
  }
}
