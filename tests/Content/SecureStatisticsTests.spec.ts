import { TestSteps } from '@poms/base-pages/TestSteps';
import { test } from '@fixtures/MyFixtures';
import { ModerationSideBar } from '@poms/base-pages/ModerationSideBar';

test.describe('Secure Statistics Author Tests', { tag: ['@regression', '@secureStatistics', '@author'] }, () =>
{
  // Pass the fixture for Secure Statistics Authors into the beforeEach hook
  test.beforeEach(async ({ loginHelper, testSetUpData, testData }, testInfo) =>
  {
    const testSteps = new TestSteps();
    await testSteps.LogInfo('Test starting');
    await testSteps.LogInfo(testInfo.title);

    // setting the isolated data for THIS specific test run
    testSetUpData.urlForTest.url = testSetUpData.validTestURLList.nisra_url;
    testSetUpData.userForTest.username = testSetUpData.validUserList.secure_stats_author_username;
    testSetUpData.userForTest.password = testSetUpData.validUserList.secure_stats_author_password;
    testSetUpData.contentTypeforTest.contentType = testSetUpData.validContentTypeList.secureStats;
    testSetUpData.contentTitleforTest.contentTitle = testData.SecureStatistics.title;
    testSetUpData.saveAsOptionForTest.saveAsOption = testSetUpData.validSaveAsOptionList.draft;

    // automatically logins based on above test data for each test
    await loginHelper.loginWithValidUser();
  });

  test('SM-Auth-TC01 - Create - Create Secure Statistics content as an "Author", perform mandatory field check and preview content', { tag: '@create' },
    async ({ loginHelper, secureStatisticsHelper, anonymousHelper, contentModerationHelper, navigateToCreatedContentHelper }) =>
    {
      await secureStatisticsHelper.createSecureStatistics({
        preview: true,
        mandatoryFieldCheck: false,
      });

      // searching as anon to ensure content is not viewable as draft
      await anonymousHelper.searchAsAnon({ edited: false });

      // log back in and naviagte to content 
      await loginHelper.loginWithValidUser();
      await navigateToCreatedContentHelper.navigateToCreatedContent({
        active: true,
        deleted: false
      });

      // moderating to needs review 
      await contentModerationHelper.authorModerateContent({
        NeedsReview: true,
      });

      // searching as anon to ensure content is not viewable as needs review 
      await anonymousHelper.searchAsAnon({ edited: false });

    });

  test('SM-Auth-TC02 - Edit - Edit Secure Statistics as an "Author" and ensure it is not published', { tag: '@edit' },
    async ({ secureStatisticsHelper, anonymousHelper }) =>
    {
      await secureStatisticsHelper.createSecureStatistics({
        preview: false,
        mandatoryFieldCheck: false,
      });

      // edit Secure Statistics
      await secureStatisticsHelper.editSecureStatistics({
        preview: true,
        dropoff: true
      });

      // searching as anon to ensure edited content is not viewable as draft
      await anonymousHelper.searchAsAnon({ edited: true });

    });

  test('SM-Auth-TC03 - Delete - Delete Secure Statistics as an "Author"', { tag: '@delete' }, async ({ secureStatisticsHelper, navigateToCreatedContentHelper }) =>
  {
    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false,
    });

    // Cancel delete Secure Statistics
    await secureStatisticsHelper.deleteSecureStatistics({
      delete: false,
      cancel: true
    });

    await navigateToCreatedContentHelper.navigateToCreatedContent({
      active: true,
      deleted: false
    });

    // delete Secure Statistics
    await secureStatisticsHelper.deleteSecureStatistics({
      delete: true,
      cancel: false
    });

    // confirm content deleted
    await navigateToCreatedContentHelper.navigateToCreatedContent({
      active: false,
      deleted: true
    });

  });

  test('SM-Auth-TC04 - Delete - Cannot delete Secure Statistics created by "Supervisor" as an "Author"', { tag: '@delete' }, async ({ page, testSetUpData, testData, secureStatisticsHelper, navigateToCreatedContentHelper, basePage, loginHelper, contentModerationHelper, anonymousHelper }) =>
  {
    const permissionCheck = new ModerationSideBar(page, testSetUpData, testData);

    // Logging out as Before each will log in as an Author.  
    await basePage.logOut();

    // Overriding user for test data with supervisor credentials  
    testSetUpData.userForTest.username = testSetUpData.validUserList.secure_stats_supervisor_username;
    testSetUpData.userForTest.password = testSetUpData.validUserList.secure_stats_supervisor_password;
    // log back in and naviagte to content 
    await loginHelper.loginWithValidUser();

    // Creating Secure Statistics as a Supervisor
    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false,
    });

    // moderating to Published
    await contentModerationHelper.supervisorModerateContent({
      NeedsReview: false,
      Published: true,
      Archive: false
    });

    // searching as anon to ensure content is viewable when published
    await anonymousHelper.searchAsAnon({ edited: false });

    // Overriding user for test data with Author credentials  
    testSetUpData.userForTest.username = testSetUpData.validUserList.secure_stats_author_username;
    testSetUpData.userForTest.password = testSetUpData.validUserList.secure_stats_author_password;

    // log back in and naviagte to content 
    await loginHelper.loginWithValidUser();

    // Navigating to Supervisors created content 
    await navigateToCreatedContentHelper.navigateToCreatedContent({
      active: true,
      deleted: false
    });

    await permissionCheck.openModerationSideBar();
    await permissionCheck.deleteButtonNotVisible();

    // searching as anon to ensure content is viewable as Author has not been able to delete 
    await anonymousHelper.searchAsAnon({ edited: false });
  });

  test('SM-Auth-TC05 - Compare Revision - Edit Secure Statistics content and ensure user is able to compare Revisions ', { tag: '@revision' }, async ({ secureStatisticsHelper, revisionHelper, testSetUpData }) =>
  {
    // creating content
    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false,
    });

    // overriding test data so that Edit test saves as Needs Review
    testSetUpData.saveAsOptionForTest.saveAsOption = testSetUpData.validSaveAsOptionList.needsreview;

    // edit Secure Statistics
    await secureStatisticsHelper.editSecureStatistics({
      preview: false
    });

    // comparing and verifying Revisions
    await revisionHelper.compareRevisions();
  });

  test('SM-Auth-TC06 - Delete Revision - Edit Secure Statistics content and ensure user is able to Delete Revisions', { tag: '@revision' }, async ({ secureStatisticsHelper, revisionHelper, testSetUpData }) =>
  {
    // creating content
    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false,
    });

    // overriding test data so that Edit test saves as Needs Review
    testSetUpData.saveAsOptionForTest.saveAsOption = testSetUpData.validSaveAsOptionList.needsreview;

    // edit Secure Statistics
    await secureStatisticsHelper.editSecureStatistics({
      preview: false
    });

    // Cancel Deletion of Revision
    await revisionHelper.deleteRevisions({
      delete: false,
      cancel: true
    });

    // Comfirm Deletion of Revision
    await revisionHelper.deleteRevisions({
      delete: true,
      cancel: false
    });
  });

  test('SM-Auth-TC07 - Revert Revision - Edit Secure Statistics content and ensure user is able to Revert Revisions', { tag: '@revision' }, async ({ secureStatisticsHelper, revisionHelper, testSetUpData }) =>
  {
    // creating content
    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false,
    });

    // overriding test data so that Edit test saves as Needs Review
    testSetUpData.saveAsOptionForTest.saveAsOption = testSetUpData.validSaveAsOptionList.needsreview;

    // edit Secure Statistics
    await secureStatisticsHelper.editSecureStatistics({
      preview: false
    });

    // Cancel Reverting of Revision and verify edited version is still visible
    await revisionHelper.revertRevisions({
      revert: false,
      cancel: true
    });

    // Comfirm reverting of Revision and verify inital version is now visible 
    await revisionHelper.revertRevisions({
      revert: true,
      cancel: false
    });
  });

  test('SM-Auth-TC08 - Workbench -  Create Secure Statistics content as an "Author", and use Workbench to complete all moderation states available', { tag: '@workbench' }, async ({ secureStatisticsHelper, contentModerationHelper, workBenchHelper, navigateToCreatedContentHelper, basePage, loginHelper, testSetUpData }) =>
  {
    // creating Secure Statistics as a draft and performing mandatory field check
    console.log(testSetUpData.contentTitleforTest.contentTitle + ' - creating content with this title');

    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false
    });

    await workBenchHelper.authorWorkBench({
      draft: true,
      needsReview: false,
      archived: false
    });

    // moderating to needs review 
    await contentModerationHelper.authorModerateContent({
      NeedsReview: true,
    });

    await workBenchHelper.authorWorkBench({
      draft: false,
      needsReview: true,
      archived: false
    });


    //Logging in as a supervisor to Archive Content as authors can view archive content but are unable to archive themseleves
    await basePage.logOut();

    // Overriding user for test data with supervisor credentials  
    testSetUpData.userForTest.username = testSetUpData.validUserList.secure_stats_supervisor_username;
    testSetUpData.userForTest.password = testSetUpData.validUserList.secure_stats_supervisor_password;
    // log back in and naviagte to content 
    await loginHelper.loginWithValidUser();

    // Navigating to authors created content 
    await navigateToCreatedContentHelper.navigateToCreatedContent({
      active: true,
      deleted: false
    });

    // moderating to Archived
    await contentModerationHelper.supervisorModerateContent({
      NeedsReview: false,
      Published: false,
      Archive: true
    });

    // Logging out to complete author workbench.  
    await basePage.logOut();

    // Overriding user for test data with author credentials  
    testSetUpData.userForTest.username = testSetUpData.validUserList.secure_stats_author_username;
    testSetUpData.userForTest.password = testSetUpData.validUserList.secure_stats_author_password;
    // log back in and naviagte to content 
    await loginHelper.loginWithValidUser();

    await workBenchHelper.authorWorkBench({
      draft: false,
      needsReview: false,
      archived: true
    });
  });

  test('SM-Auth-TC09 - Create - Create Secure Statistics content as an "Author", to test external publications', { tag: '@create' }, async ({ secureStatisticsHelper, anonymousHelper }) =>
  {
    // create pub with external link
    await secureStatisticsHelper.createExternalLinkPublication();

    // searching as anon to ensure content is not viewable as draft
    await anonymousHelper.searchAsAnon({ edited: false });

  });

  test('SM-Auth-TC10 - Edit - Edit Secure Statistics as an "Author" and ensure external publication can be edited', { tag: '@edit' }, async ({ secureStatisticsHelper, anonymousHelper }) =>
  {

   // create pub with external link
    await secureStatisticsHelper.createExternalLinkPublication();

    // edit pub with external link
    await secureStatisticsHelper.editExternalLinkSecureStatistics();

    // searching as anon to ensure edited content is not viewable as draft
    await anonymousHelper.searchAsAnon({ edited: true });
  });

});

test.describe('Secure Statistics Supervisor Tests', { tag: ['@regression', '@Secure Statistics', '@supervisor'] }, () =>
{
  // Pass the fixture for Secure Statistics Authors into the beforeEach hook
  test.beforeEach(async ({ loginHelper, testSetUpData, testData }, testInfo) =>
  {
    const testSteps = new TestSteps();
    await testSteps.LogInfo('Test starting');
    await testSteps.LogInfo(testInfo.title);

    // setting the isolated data for THIS specific test run
    testSetUpData.urlForTest.url = testSetUpData.validTestURLList.nisra_url;
    testSetUpData.userForTest.username = testSetUpData.validUserList.secure_stats_supervisor_username;
    testSetUpData.userForTest.password = testSetUpData.validUserList.secure_stats_supervisor_password;
    testSetUpData.contentTypeforTest.contentType = testSetUpData.validContentTypeList.secureStats;
    testSetUpData.contentTitleforTest.contentTitle = testData.SecureStatistics.title;
    testSetUpData.saveAsOptionForTest.saveAsOption = testSetUpData.validSaveAsOptionList.draft;

    // automatically logins based on above test data for each test
    await loginHelper.loginWithValidUser();
  });

  test('SM-Super-TC01 - Create - Create Secure Statistics content as an "Supervisor", perform mandatory field check and preview content', { tag: '@create' },
    async ({ secureStatisticsHelper, anonymousHelper, loginHelper, contentModerationHelper, navigateToCreatedContentHelper, testSetUpData }) =>
    {
      // creating Secure Statistics as a draft and performing mandatory field check
      console.log(testSetUpData.contentTitleforTest.contentTitle + ' - creating content with this title');

      await secureStatisticsHelper.createSecureStatistics({
        preview: true,
        mandatoryFieldCheck: false,
      });

      // searching as anon to ensure content is not viewable as draft
      await anonymousHelper.searchAsAnon({ edited: false });

      // log back in and naviagte to content 
      await loginHelper.loginWithValidUser();
      await navigateToCreatedContentHelper.navigateToCreatedContent({
        active: true,
        deleted: false
      });

      // moderating to needs review 
      await contentModerationHelper.supervisorModerateContent({
        NeedsReview: true,
        Published: false,
        Archive: false
      });

      // searching as anon to ensure content is not viewable as needs review 
      await anonymousHelper.searchAsAnon({ edited: false });

      // log back in and naviagte to content 
      await loginHelper.loginWithValidUser();
      await navigateToCreatedContentHelper.navigateToCreatedContent({
        active: true,
        deleted: false
      });

      // moderating to published  
      await contentModerationHelper.supervisorModerateContent({
        NeedsReview: false,
        Published: true,
        Archive: false
      });

      // searching as anon to ensure content is viewable as it is published 
      await anonymousHelper.searchAsAnon({ edited: false });

      // log back in and naviagte to content 
      await loginHelper.loginWithValidUser();
      await navigateToCreatedContentHelper.navigateToCreatedContent({
        active: true,
        deleted: false
      });

      // moderating to archived  
      await contentModerationHelper.supervisorModerateContent({
        NeedsReview: false,
        Published: false,
        Archive: true
      });

      // searching as anon to ensure content is viewable as it is published 
      await anonymousHelper.searchAsAnon({ edited: false });

    });

  test('SM-Super-TC02 - Edit - Edit Published Secure Statistics content and ensure edit is published as a "Supervisor" ', { tag: '@edit' }, async ({ secureStatisticsHelper, anonymousHelper, contentModerationHelper }) =>
  {
    // creating content
    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false,
    });

    // moderating to published  
    await contentModerationHelper.supervisorModerateContent({
      NeedsReview: false,
      Published: true,
      Archive: false
    });

    // edit Secure Statistics
    await secureStatisticsHelper.editSecureStatistics({
      preview: true,
      dropoff: true
    });

    // moderating edited content to published
    await contentModerationHelper.supervisorModerateContent({
      NeedsReview: false,
      Published: true,
      Archive: false
    });

    // ensure edit does not publish published set to true
    await anonymousHelper.searchAsAnon({ edited: true });
  });

  test('SM-Super-TC03 - Delete - Delete Published Secure Statistics as "Supervisor" and confirm it isnt viewable as an anon user', { tag: '@delete' }, async ({ secureStatisticsHelper, anonymousHelper, loginHelper, contentModerationHelper, navigateToCreatedContentHelper }) =>
  {
    // creating content
    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false,
    });

    // moderating to published  
    await contentModerationHelper.supervisorModerateContent({
      NeedsReview: false,
      Published: true,
      Archive: false
    });

    // cancel delete Secure Statistics
    await secureStatisticsHelper.deleteSecureStatistics({
      delete: false,
      cancel: true
    });

    // ensure cancel has not deleted content and it is viewable to anon users
    await anonymousHelper.searchAsAnon({ edited: false });

    // log back in and naviagte to content 
    await loginHelper.loginWithValidUser();
    await navigateToCreatedContentHelper.navigateToCreatedContent({
      active: true,
      deleted: false
    });

    // delete Secure Statistics
    await secureStatisticsHelper.deleteSecureStatistics({
      delete: true,
      cancel: false
    });

    // confirm content deleted logged in on content page
    await navigateToCreatedContentHelper.navigateToCreatedContent({
      active: false,
      deleted: true
    });

    // ensure Secure Statistics is deleted and not viewable to anon users 
    await anonymousHelper.searchAsAnon({ edited: false });
  });

  test('SM-Super-TC04 - Delete - Can delete Secure Statistics created by "Author" as an "Supervisor"', { tag: '@delete' }, async ({ secureStatisticsHelper, navigateToCreatedContentHelper, basePage, loginHelper, contentModerationHelper, anonymousHelper, testSetUpData }) =>
  {
    // Logging out as Before each will log in as an Author.  
    await basePage.logOut();

    // Overriding user for test data with Author credentials  
    testSetUpData.userForTest.username = testSetUpData.validUserList.secure_stats_author_username;
    testSetUpData.userForTest.password = testSetUpData.validUserList.secure_stats_author_password;
    // log back in and naviagte to content 
    await loginHelper.loginWithValidUser();

    // Creating Secure Statistics as a Author
    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false,
    });


    // searching as anon to ensure content is not viewable when is a Needs Review state
    await anonymousHelper.searchAsAnon({ edited: false });

    // Overriding user for test data with Supervisor credentials  
    testSetUpData.userForTest.username = testSetUpData.validUserList.secure_stats_supervisor_username;
    testSetUpData.userForTest.password = testSetUpData.validUserList.secure_stats_supervisor_password;

    // log back in and naviagte to content 
    await loginHelper.loginWithValidUser();

    // Navigating to Authors created content 
    await navigateToCreatedContentHelper.navigateToCreatedContent({
      active: true,
      deleted: false
    });

    // delete authors Secure Statistics
    await secureStatisticsHelper.deleteSecureStatistics({
      delete: true,
      cancel: false
    });

    // confirm content deleted logged in on content page
    await navigateToCreatedContentHelper.navigateToCreatedContent({
      active: false,
      deleted: true
    });
  });

  test('SM-Super-TC05 - Compare Revision - Edit Secure Statistics content and ensure user is able to compare Revisions ', { tag: '@revision' }, async ({ secureStatisticsHelper, revisionHelper, testSetUpData }) =>
  {
    // creating content
    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false,
    });

    // overriding test data so that Edit test saves as Needs Review
    testSetUpData.saveAsOptionForTest.saveAsOption = testSetUpData.validSaveAsOptionList.needsreview;

    // edit Secure Statistics
    await secureStatisticsHelper.editSecureStatistics({
      preview: false
    });

    // comparing and verifying Revisions
    await revisionHelper.compareRevisions();

  });

  test('SM-Super-TC06 - Delete Revision - Edit Secure Statistics content and ensure user is able to Delete Revisions', { tag: '@revision' }, async ({ secureStatisticsHelper, revisionHelper, testSetUpData }) =>
  {
    // creating content
    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false,
    });

    // overriding test data so that Edit test saves as Needs Review
    testSetUpData.saveAsOptionForTest.saveAsOption = testSetUpData.validSaveAsOptionList.needsreview;

    // edit Secure Statistics
    await secureStatisticsHelper.editSecureStatistics({
      preview: false
    });

    // Cancel Deletion of Revision
    await revisionHelper.deleteRevisions({
      delete: false,
      cancel: true
    });

    // Comfirm Deletion of Revision
    await revisionHelper.deleteRevisions({
      delete: true,
      cancel: false
    });
  });

  test('SM-Super-TC07 - Revert Revision - Edit Secure Statistics content and ensure user is able to Revert Revisions', { tag: '@revision' }, async ({ secureStatisticsHelper, revisionHelper, testSetUpData }) =>
  {
    // creating content
    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false,
    });

    // overriding test data so that Edit test saves as Needs Review
    testSetUpData.saveAsOptionForTest.saveAsOption = testSetUpData.validSaveAsOptionList.needsreview;

    // edit Secure Statistics
    await secureStatisticsHelper.editSecureStatistics({
      preview: false
    });

    // Cancel Reverting of Revision and verify edited version is still visible
    await revisionHelper.revertRevisions({
      revert: false,
      cancel: true
    });

    // Comfirm reverting of Revision and verify inital version is now visible 
    await revisionHelper.revertRevisions({
      revert: true,
      cancel: false
    });
  });

  test('SM-Super-TC08 - Workbench -  Create Secure Statistics content as an "Supervisor", and use Workbench to complete all moderation states', { tag: '@workbench' }, async ({ secureStatisticsHelper, contentModerationHelper, workBenchHelper, testSetUpData }) =>
  {
    // creating Secure Statistics as a draft and performing mandatory field check
    console.log(testSetUpData.contentTitleforTest.contentTitle + ' - creating content with this title');

    await secureStatisticsHelper.createSecureStatistics({
      preview: false,
      mandatoryFieldCheck: false
    });

    await workBenchHelper.supervisorWorkBench({
      draft: true,
      needsReview: false,
      archived: false
    });

    // moderating to needs review 
    await contentModerationHelper.supervisorModerateContent({
      NeedsReview: true,
      Published: false,
      Archive: false
    });

    await workBenchHelper.supervisorWorkBench({
      draft: false,
      needsReview: true,
      archived: false
    });

    // moderating to needs review 
    await contentModerationHelper.supervisorModerateContent({
      NeedsReview: false,
      Published: false,
      Archive: true
    });

    await workBenchHelper.supervisorWorkBench({
      draft: false,
      needsReview: false,
      archived: true
    });
  });

  test('SM-Super-TC09 - Create - Create Secure Statistics content as an "Super", to test external publications', { tag: '@create' }, async ({ secureStatisticsHelper, anonymousHelper, loginHelper, contentModerationHelper, navigateToCreatedContentHelper, testSetUpData }) =>
  {

     // create pub with external link
    await secureStatisticsHelper.createExternalLinkPublication();

    // moderating to published
    await contentModerationHelper.supervisorModerateContent({
      NeedsReview: false,
      Published: true,
      Archive: false
    });

    // overriding content type for test to pub external link due to external link needing different verification DO NOT MOVE FROM THIS POSISTION
    testSetUpData.contentTypeforTest.contentType = testSetUpData.validContentTypeList.secureStatsExternalLink;

    // verifying external link can be used by anon users - as test is overriden method will NOT perform facet filter check as tested in other tests
    await anonymousHelper.searchAsAnon({ edited: false });

  });

  test('SM-Super-TC10 - Edit - Edit Secure Statistics content as an "Super" and ensure external publication can be edited', { tag: '@edit' }, async ({ secureStatisticsHelper, anonymousHelper, contentModerationHelper, navigateToCreatedContentHelper, testSetUpData }) =>
  {

    // create pub with external link
    await secureStatisticsHelper.createExternalLinkPublication();

    // edit pub with external link
    await secureStatisticsHelper.editExternalLinkSecureStatistics();

    // moderating to published
    await contentModerationHelper.supervisorModerateContent({
      NeedsReview: false,
      Published: true,
      Archive: false
    });

    // overriding content type for test to pub external link due to external link needing different verification DO NOT MOVE FROM POSITION
    testSetUpData.contentTypeforTest.contentType = testSetUpData.validContentTypeList.secureStatsExternalLink;

    // searching as anon to ensure edited content is not viewable as draft
    await anonymousHelper.searchAsAnon({ edited: true });
  });
});