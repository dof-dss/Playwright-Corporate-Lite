// import { TestSteps } from '@poms/base-pages/TestSteps';
// import { test } from '@fixtures/MyFixtures';

// test.describe('Departmental Information Supervisor Tests', { tag: ['@regression', '@departmentalinformation', '@supervisor'] }, () =>
// {
//   test.beforeEach(async ({ loginHelper, testSetUpData, testData }, testInfo) =>
//   {
//     const testSteps = new TestSteps();
//     await testSteps.LogInfo('Test starting');
//     await testSteps.LogInfo(testInfo.title);

//     testSetUpData.urlForTest.url = testSetUpData.validTestURLList.nisra_url;
//     testSetUpData.userForTest.username = testSetUpData.validUserList.editor_username;
//     testSetUpData.userForTest.password = testSetUpData.validUserList.editor_password;
//     testSetUpData.contentTypeforTest.contentType = testSetUpData.validContentTypeList.deptinfo;
//     testSetUpData.contentTitleforTest.contentTitle = testData.DepartmentalInformation.title;
//     testSetUpData.saveAsOptionForTest.saveAsOption = testSetUpData.validSaveAsOptionList.draft;

//     await loginHelper.loginWithValidUser();
//   });

//   test('DEPT-INFO-Editor-TC01 - Create - Create Departmental Information as a "Supervisor", perform mandatory field check and preview content', { tag: '@create' },
//     async ({ departmentalInformationHelper, anonymousHelper, loginHelper, contentModerationHelper, navigateToCreatedContentHelper }) =>
//     {
//       await departmentalInformationHelper.createDepartmentalInformation({
//         preview: true,
//         mandatoryFieldCheck: true,
//       });

//       await anonymousHelper.searchAsAnon({ edited: false });

//       await loginHelper.loginWithValidUser();
//       await navigateToCreatedContentHelper.navigateToCreatedContent({
//         active: true,
//         deleted: false
//       });

//       await contentModerationHelper.supervisorModerateContent({
//         NeedsReview: true,
//         Published: false,
//         Archive: false
//       });

//       await anonymousHelper.searchAsAnon({ edited: false });

//       await loginHelper.loginWithValidUser();
//       await navigateToCreatedContentHelper.navigateToCreatedContent({
//         active: true,
//         deleted: false
//       });

//       await contentModerationHelper.supervisorModerateContent({
//         NeedsReview: false,
//         Published: true,
//         Archive: false
//       });

//       await anonymousHelper.searchAsAnon({ edited: false });

//       await loginHelper.loginWithValidUser();
//       await navigateToCreatedContentHelper.navigateToCreatedContent({
//         active: true,
//         deleted: false
//       });

//       await contentModerationHelper.supervisorModerateContent({
//         NeedsReview: false,
//         Published: false,
//         Archive: true
//       });

//       await anonymousHelper.searchAsAnon({ edited: false });
//     });

//   test('DEPT-INFO-Editor-TC02 - Edit - Edit Published Departmental Information and ensure edit is published as a "Supervisor"', { tag: '@edit' },
//     async ({ departmentalInformationHelper, anonymousHelper, contentModerationHelper }) =>
//     {
//       await departmentalInformationHelper.createDepartmentalInformation({
//         preview: false,
//         mandatoryFieldCheck: false,
//       });

//       await contentModerationHelper.supervisorModerateContent({
//         NeedsReview: false,
//         Published: true,
//         Archive: false
//       });

//       await departmentalInformationHelper.editDepartmentalInformation({
//         preview: true,
//         dropoff: true
//       });

//       await contentModerationHelper.supervisorModerateContent({
//         NeedsReview: false,
//         Published: true,
//         Archive: false
//       });

//       await anonymousHelper.searchAsAnon({ edited: true });
//     });

//   test('DEPT-INFO-Editor-TC03 - Delete - Delete Published Departmental Information as "Supervisor" and confirm it is not viewable as an anonymous user', { tag: '@delete' },
//     async ({ departmentalInformationHelper, anonymousHelper, loginHelper, contentModerationHelper, navigateToCreatedContentHelper }) =>
//     {
//       await departmentalInformationHelper.createDepartmentalInformation({
//         preview: false,
//         mandatoryFieldCheck: false,
//       });

//       await contentModerationHelper.supervisorModerateContent({
//         NeedsReview: false,
//         Published: true,
//         Archive: false
//       });

//       await departmentalInformationHelper.deleteDepartmentalInformation({
//         delete: false,
//         cancel: true
//       });

//       await anonymousHelper.searchAsAnon({ edited: false });

//       await loginHelper.loginWithValidUser();
//       await navigateToCreatedContentHelper.navigateToCreatedContent({
//         active: true,
//         deleted: false
//       });

//       await departmentalInformationHelper.deleteDepartmentalInformation({
//         delete: true,
//         cancel: false
//       });

//       await navigateToCreatedContentHelper.navigateToCreatedContent({
//         active: false,
//         deleted: true
//       });

//       await anonymousHelper.searchAsAnon({ edited: false });
//     });

//   test('DEPT-INFO-Editor-TC04 - Delete - Delete Departmental Information created by an "Author" as a "Supervisor"', { tag: '@delete' },
//     async ({ departmentalInformationHelper, navigateToCreatedContentHelper, basePage, loginHelper, anonymousHelper, testSetUpData }) =>
//     {
//       await basePage.logOut();

//       testSetUpData.userForTest.username = testSetUpData.validUserList.author_username;
//       testSetUpData.userForTest.password = testSetUpData.validUserList.author_password;
//       await loginHelper.loginWithValidUser();

//       await departmentalInformationHelper.createDepartmentalInformation({
//         preview: false,
//         mandatoryFieldCheck: false,
//       });

//       await anonymousHelper.searchAsAnon({ edited: false });

//       testSetUpData.userForTest.username = testSetUpData.validUserList.supervisor_username;
//       testSetUpData.userForTest.password = testSetUpData.validUserList.supervisor_password;
//       await loginHelper.loginWithValidUser();

//       await navigateToCreatedContentHelper.navigateToCreatedContent({
//         active: true,
//         deleted: false
//       });

//       await departmentalInformationHelper.deleteDepartmentalInformation({
//         delete: true,
//         cancel: false
//       });

//       await navigateToCreatedContentHelper.navigateToCreatedContent({
//         active: false,
//         deleted: true
//       });
//     });

//   test('DEPT-INFO-Editor-TC05 - Compare Revision - Edit Departmental Information and compare revisions', { tag: '@revision' },
//     async ({ departmentalInformationHelper, revisionHelper, testSetUpData }) =>
//     {
//       await departmentalInformationHelper.createDepartmentalInformation({
//         preview: false,
//         mandatoryFieldCheck: false,
//       });

//       testSetUpData.saveAsOptionForTest.saveAsOption = testSetUpData.validSaveAsOptionList.needsreview;
//       await departmentalInformationHelper.editDepartmentalInformation({
//         preview: false
//       });

//       await revisionHelper.compareRevisions();
//     });

//   test('DEPT-INFO-Editor-TC06 - Delete Revision - Edit Departmental Information and delete a revision', { tag: '@revision' },
//     async ({ departmentalInformationHelper, revisionHelper, testSetUpData }) =>
//     {
//       await departmentalInformationHelper.createDepartmentalInformation({
//         preview: false,
//         mandatoryFieldCheck: false,
//       });

//       testSetUpData.saveAsOptionForTest.saveAsOption = testSetUpData.validSaveAsOptionList.needsreview;
//       await departmentalInformationHelper.editDepartmentalInformation({
//         preview: false
//       });

//       await revisionHelper.deleteRevisions({
//         delete: false,
//         cancel: true
//       });

//       await revisionHelper.deleteRevisions({
//         delete: true,
//         cancel: false
//       });
//     });

//   test('DEPT-INFO-Editor-TC07 - Revert Revision - Edit Departmental Information and revert a revision', { tag: '@revision' },
//     async ({ departmentalInformationHelper, revisionHelper, testSetUpData }) =>
//     {
//       await departmentalInformationHelper.createDepartmentalInformation({
//         preview: false,
//         mandatoryFieldCheck: false,
//       });

//       testSetUpData.saveAsOptionForTest.saveAsOption = testSetUpData.validSaveAsOptionList.needsreview;
//       await departmentalInformationHelper.editDepartmentalInformation({
//         preview: false
//       });

//       await revisionHelper.revertRevisions({
//         revert: false,
//         cancel: true
//       });

//       await revisionHelper.revertRevisions({
//         revert: true,
//         cancel: false
//       });
//     });

//   test('DEPT-INFO-Editor-TC08 - Workbench - Create Departmental Information as a "Supervisor" and complete the available moderation states', { tag: '@workbench' },
//     async ({ departmentalInformationHelper, contentModerationHelper, workBenchHelper }) =>
//     {
//       await departmentalInformationHelper.createDepartmentalInformation({
//         preview: false,
//         mandatoryFieldCheck: false
//       });

//       await workBenchHelper.supervisorWorkBench({
//         draft: true,
//         needsReview: false,
//         archived: false
//       });

//       await contentModerationHelper.supervisorModerateContent({
//         NeedsReview: true,
//         Published: false,
//         Archive: false
//       });

//       await workBenchHelper.supervisorWorkBench({
//         draft: false,
//         needsReview: true,
//         archived: false
//       });

//       await contentModerationHelper.supervisorModerateContent({
//         NeedsReview: false,
//         Published: false,
//         Archive: true
//       });

//       await workBenchHelper.supervisorWorkBench({
//         draft: false,
//         needsReview: false,
//         archived: true
//       });
//     });
// });
