import { GalleryImageValues } from "@poms/base-pages/UploadMedia";
import { LINK_TYPES } from '@poms/content-pages/Link/LinkCreatePage';
import type { ResearcherProfileSaveData } from '@poms/content-pages/ResearcherProfile/ResearcherProfileCreatePage';

export const TestSetUpData = {
  // QA Accounts Managment
  qaAccounts: {
    finance_url_ddev: process.env.FINANCE_URL!,
    qaAccountManagementToken: process.env.QA_ACCOUNT_MANAGEMENT_TOKEN!
  },

  // test data to be overridden in tests 
  urlForTest: { url: '' },
  userForTest: { username: '', password: '' },
  contentTypeforTest: { contentType: '' },
  contentTitleforTest: { contentTitle: '' },
  saveAsOptionForTest: { saveAsOption: '' },
  moderationStateForTest: { moderationState: '' },
  previewContentForTest: { preview: false },

  // valid urls 
  validTestURLList: {
    afbi_url: process.env.AFBI_URL!,
    etini_url: process.env.ETINI_URL!,
    hse_url: process.env.HSE_URL!,
    nmsc_url: process.env.NMSC_URL!,
    nisra_url: process.env.NISRA_URL!
  },

  // valid user list
  validUserList: {
    author_username: process.env.AUTHOR_USERNAME!,
    author_password: process.env.AUTHOR_PASSWORD!,

    supervisor_username: process.env.SUPERVISOR_USERNAME!,
    supervisor_password: process.env.SUPERVISOR_PASSWORD!,

    editor_username: process.env.EDITOR_USERNAME!,
    editor_password: process.env.EDITOR_PASSWORD!,

    homepage_supervisor_username: process.env.HOMEPAGE_SUPERVISOR_USERNAME!,
    homepage_supervisor_password: process.env.HOMEPAGE_SUPERVISOR_PASSWORD!,

    secure_stats_author_username: process.env.SECURE_STATS_AUTHOR_USERNAME!,
    secure_stats_author_password: process.env.SECURE_STATS_AUTHOR_PASSWORD!,

    secure_stats_supervisor_username: process.env.SECURE_STATS_SUPERVISOR_USERNAME!,
    secure_stats_supervisor_password: process.env.SECURE_STATS_SUPERVISOR_PASSWORD!,

    secure_market_author_username: process.env.SECURE_MARKET_AUTHOR_USERNAME!,
    secure_market_author_password: process.env.SECURE_MARKET_AUTHOR_PASSWORD!,

    secure_market_supervisor_username: process.env.SECURE_MARKET_SUPERVISOR_USERNAME!,
    secure_market_supervisor_password: process.env.SECURE_MARKET_SUPERVISOR_PASSWORD!,

    publication_series_super_username: process.env.PUBLICATION_SERIES_SUPER_USERNAME!,
    publication_series_super_password: process.env.PUBLICATION_SERIES_SUPER_PASSWORD!,

    admin_username: process.env.ADMIN_USERNAME!,
    admin_password: process.env.ADMIN_PASSWORD!
  },

  // valid content type list
  validContentTypeList: {
    alert: 'Alert',
    application: 'Application',
    article: 'Article',
    articleCKEditorFull: 'Article CKEditor Full',
    chart: 'Chart',
    consultation: 'Consultation',
    consultationFutureDate: 'Consultation Future Date',
    contact: 'Contact',
    deptinfo: 'Departmental information',
    feature: 'Feature',
    featuredContentList: 'Featured Content List',
    gallery: 'Gallery',
    link: 'Link',
    news: 'News',
    page: 'Page',
    profile: 'Profile',
    publication: 'Publication',
    publicationExternalLink: 'Publication External Link',
    researcherProfile: 'Researcher profile',
    secureStats: 'Secure statistics',
    secureStatsExternalLink: 'Secure statistics External Link',
    secureMarket: 'Secure - market sensitive statistics',
    secureMarketExternalLink: 'Secure Market External Link',

    webform: 'Webform'
  },

  // valid save as option list
  validSaveAsOptionList: {
    draft: 'draft',
    needsreview: 'needs_review',
    published: 'published',
    archived: 'archived',
  },

  // valid Moderation states
  validModerationStates: {
    draft: 'Draft',
    needsreview: 'Needs Review',
    published: 'Published',
    archived: 'Archived',
    deleted: 'Deleted'
  }

};

// Logic for dynamic dates should be inside a function or calculated once
const getTimestamp = () => new Date().toISOString().replace(/[^0-9]/g, "").slice(0, 16);
const getRandom10Digits = () => Math.floor(10000000 + Math.random() * 9000000000).toString();

// caches a random-suffixed name per key until resetMediaLibraryNames() is called
const mediaLibraryNameCache: Record<string, string> = {};
const cachedName = (key: string, prefix: string) =>
  mediaLibraryNameCache[key] ??= prefix + ' - ' + getRandom10Digits();
export const resetMediaLibraryNames = () =>
{
  for (const key of Object.keys(mediaLibraryNameCache)) delete mediaLibraryNameCache[key];
};

const startDate = new Date();
// Format to YYYY-MM-DD
const formattedStartDate = startDate.toISOString().split('T')[0];
const startDate18MonthsEarlier = new Date(startDate);
startDate18MonthsEarlier.setUTCMonth(startDate18MonthsEarlier.getUTCMonth() - 18);
const formattedStartDate18MonthsEarlier = startDate18MonthsEarlier.toISOString().split('T')[0];

const startDateEdited = new Date();
// adding 7 days to todays date
startDateEdited.setDate(startDateEdited.getDate() + 32);
// Format to YYYY-MM-DD
const formattedStarDateEdited = startDateEdited.toISOString().split('T')[0];

const endDate = new Date();
// adding 7 days to todays date
endDate.setDate(endDate.getDate() + 31);
// Format to YYYY-MM-DD
const formattedEndDate = endDate.toISOString().split('T')[0];
const endDate18MonthsEarlier = new Date();
endDate18MonthsEarlier.setUTCMonth(endDate18MonthsEarlier.getUTCMonth() - 18);
const formattedEndDate18MonthsEarlier = endDate18MonthsEarlier.toISOString().split('T')[0];

const endDateEdited = new Date();
// adding 7 days to todays date
endDateEdited.setDate(endDateEdited.getDate() + 37);
// Format to YYYY-MM-DD
const formattedEndDateEdited = endDateEdited.toISOString().split('T')[0];

const futureStartDate = new Date();
// adding 7 days to todays date
futureStartDate.setDate(futureStartDate.getDate() + 3);
// Format to YYYY-MM-DD
const formattedFutureStartDate = futureStartDate.toISOString().split('T')[0];


///////////////////////////////////////////////////////////////////////////

// verification date times 

const formatConsultationDate = (date: string) => new Date(`${date}T00:00:00Z`).toLocaleDateString('en-GB', {
  day: '2-digit',
  month: 'long',
  year: 'numeric',
  timeZone: 'UTC'
});
const verifyConsultationStartDate = formatConsultationDate(formattedStartDate);
const verifyConsultationEndDate = formatConsultationDate(formattedEndDate);

const verifyStartDate = new Date();
const verifyStartDateFormated = verifyStartDate.toLocaleDateString('en-GB', {
  day: '2-digit',
  month: 'long',
  year: 'numeric'
});

const verifyFutureStartDateFormat = new Date();
verifyFutureStartDateFormat.setDate(verifyFutureStartDateFormat.getDate() + 3);
const verifyFutureStartDateFormated = verifyFutureStartDateFormat.toLocaleDateString('en-GB', {
  day: 'numeric',
  month: 'long',
  year: 'numeric'
});

export const TestData = {

  get dateTime() { return new Date().toISOString(); },

  Media: {
    // attachment 1 values
    attachmentFileName: 'AutomationTesting.pdf',
    attachmentFileNameEdited: 'AutomationTestingEdited.pdf',

    secureAttachmentFileName: 'SecurePublication.pdf',
    secureAttachmentFileNameEdited: 'SecurePublicationEdited.pdf',

    // image 1 values 
    imageFileName: 'TestingImage.jpg',
    imageAltText: 'Testing Image Alt text',
    imageCaptionEdited: 'Testing Image Caption Edited',
    imageTitle: 'Testing Image Title',
    imageCaption: 'Testing Image Caption',
    imageName: 'Automated image Testing New',

    // image 2 name has no other values as this tests that the other fields are not mandatory
    imageFileNameEdited: 'TestingImageEdited.png',
    imageNameEdited: 'Automated attachement Testing Edited',

    // gallery image values
    galleryImage1FileName: 'TestGallery.jpg',
    galleryImageAltText: 'Gallery Image 1 alt text',
    galleryImageTitle: 'Gallery Image 1 Title',
    galleryImageCaption: 'This is Gallery Image 1 Caption',
    galleryImageName: 'Automated gallery image 1 Testing',

    // gallery image 2 values
    galleryImage2FileName: 'TestGallery2.jpg',
    galleryImage2AltText: 'Gallery Image 2 alt text',
    galleryImage2Title: 'Gallery Image 2 Title',
    galleryImage2Caption: 'This is Gallery Image 2 Caption',
    galleryImage2Name: 'Automated gallery image 2  Testing',

    // gallery image 3 values
    galleryImage3FileName: 'TestGallery3.jpg',
    galleryImage3AltText: 'Gallery Image 3 alt text',
    galleryImage3Title: 'Gallery Image 3 Title',
    galleryImage3Caption: 'This is Gallery Image 3 Caption',
    galleryImage3Name: 'Automated gallery image 3  Testing',

    // gallery image 4 values
    galleryImage4FileName: 'TestGallery4.jpg',
    galleryImage4AltText: 'Gallery Image 4 alt text',
    galleryImage4Title: 'Gallery Image 4 Title',
    galleryImage4Caption: 'This is Gallery Image 4 Caption',
    galleryImage4Name: 'Automated gallery image 4 Testing',

    // gallery image 5 values
    galleryImage5FileName: 'TestGallery5.jpg',
    galleryImage5AltText: 'Gallery Image 5 alt text',
    galleryImage5Title: 'Gallery Image 5 Title',
    galleryImage5Caption: 'This is Gallery Image 5 Caption',
    galleryImage5Name: 'Automated gallery image 5 Testing',

    // Gallery image edited name has no other values as this tests that the other fields are not mandatory
    galleryImage1FileNameEdited: 'TestingImageEdited.png',
    galleryImage1NameEdited: 'Gallery image edited',

    BannerImageFileName: 'BannerImage.jpg',
    BannerImageFileNameEdited: 'BannerImageEdit.png',
    bannerName: 'Automated Banner Testing New',
    bannerNameEdited: 'Automated Banner Testing Edited',
    bannerImageAltText: 'Banner Image alt text',
    bannerImageTitle: 'Banner Image Title',
    bannerImageCaption: 'This is Banner Image Caption',
    bannerImageAltTextEdited: 'Banner Image edited alt text',
    bannerImageTitleEdited: 'Banner Image Edited Title',
    bannerImageCaptionEdited: 'This is Edited Banner Image Caption',

    BannerOverlayImageFileName: 'BannerOverlayImage.jpg',
    BannerOverlayImageFileNameEdited: 'BannerOverlayImageEdited.jpg',
    bannerOverlayName: 'Automated Banner Overlay Testing New',
    bannerOverlayNameEdited: 'Automated Banner Overlay Testing Edited',
    bannerOverlayImageAltText: 'Banner Overlay Image alt text',
    bannerOverlayImageTitle: 'Banner Overlay Image Title',
    bannerOverlayImageCaption: 'This is Banner Overlay Image Caption',

    BannerImageThinFileName: 'BannerThinImage.jpg',
    BannerImageThinFileNameEdited: 'BannerThinImageEdited.jpg',
    bannerThinName: 'Automated Banner Thin Testing New',
    bannerThinNameEdited: 'Automated Banner Thin Testing Edited',
    bannerThinImageAltText: 'Banner Thin Image alt text',
    bannerThinImageTitle: 'Banner Thin Image Title',
    bannerThinImageCaption: 'This is Banner Thin Image Caption',

    remoteVideoURL: 'https://www.youtube.com/watch?v=thZ21emNdns',
    remoteVideoURLEdited: 'https://www.youtube.com/watch?v=H6k77SXU6cU',

    attachmentName: 'Automated attachment Testing New',
    attachmentNameEdited: 'Automated attachment Testing Edited',

    secureAttachmentName: 'Automated secure attachment Testing New',
    secureAttachmentNameEdited: 'Automated secure attachement Testing Edited',

    audioFile: 'AutomationAudio.wav',
    audioFileName: 'Automation Audio File Wav',
  },

  HSE_SiteTopics: {
    topic: 'Diving',
    topicEdited: 'Petrol',
    topic2: 'Construction',
    topic2Edited: '- None -',
  },

  Alert: {
    title: 'Automated Test - New sample Alert title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Alert title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    publishedDate: formattedStartDate,
    publishedDateEdited: formattedStarDateEdited,
    body: 'This is a new alert body content',
    bodyEdited: 'This is an edited alert body content',
    teaser: 'This is a new alert teaser',
    teaserEdited: 'This is an edited alert teaser',
    imageCaption: 'Testing Image Caption',
    imageCaptionEdited: 'Testing Image Caption Edited',
    verifyPublishedDate: verifyStartDateFormated,
    verifyPublishedDateEdited: new Date(startDateEdited).toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    }),
  },

  Application: {
    title: 'Automated Test - New sample Application title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Application title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    summary: 'This is new application summary',
    summaryEdited: 'This is edited application summary',
    additionalinfo: 'This is new application additional information',
    additionalinfoEdited: 'This is edited application additional information',
    beforeyoustart: 'This is new application before you start',
    beforeyoustartEdited: 'This is edited application before you start',
    LinkURL: 'Professional medical and environmental health advice',
    LinkURLEdited: 'https://www.nidirect.gov.uk',
    LinkText: 'Professional medical and environmental health advice',
    LinkTextEdited: 'NI Direct External'
  },

  DepartmentalInformation: {
    title: 'Automated Test - New sample Departmental Information title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Departmental Information title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    managementAndStructure: 'This is new departmental management and structure information',
    managementAndStructureEdited: 'This is edited departmental management and structure information',
    accessToInformation: 'This is new departmental access information',
    accessToInformationEdited: 'This is edited departmental access information',
    contactInformation: 'This is new departmental contact information',
    contactInformationEdited: 'This is edited departmental contact information',
    addressSearch: 'Stormont',
    addressResult: 'Stormont, Belfast BT4 3SR, UK',
    addressSearchEdited: 'London',
    addressResultEdited: 'London, UK',
    socialURL: 'https://www.nidirect.gov.uk',
    socialURLEdited: 'https://www.nisra.gov.uk',
  },

  Article: {
    title: 'Automated Test - New sample Article title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Article title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    summary: 'This is a new Article summary',
    summaryEdited: 'This is a edited Article summary',
    areaOfExpertise: 'Animal Health and Welfare',
    areaOfExpertise2: 'Food Quality and Safety',
    areaOfExpertiseEdited: '- None -',
    areaOfExpertise2Edited: 'Environmental Protection',
    service: 'Research & Development',
    service2: 'Specialist Facilities',
    serviceEdited: 'Specialist Advice',
    service2Edited: '- None -',
    body: 'This is a new article body content',
    bodyEdited: 'This is a edited article body content',

        //Topic ETINI
    SitetopicETI: 'Inspection',
    Sitetopic2ETI: 'Making our evaluations',

    OrganisationalPhaseETI: 'European Social Fund',
    OrganisationalPhase2ETI: 'Youth',

    //Topic HSE
    sitetopicHSE: 'Asthma',
    sitetopic2HSE: 'Chemicals',
  },

  Books: {
    BookTitle: 'Automated Test - New sample Book title' + ' - ' + getTimestamp(),
    BookTitleEdited: 'Automated Test - Edited sample Book title' + ' - ' + getTimestamp(),

    Chapter1Title: 'Chapter One' + ' - ' + getRandom10Digits(),
    Chapter1TitleEdited: 'Chapter One Edited' + ' - ' + getRandom10Digits(),
    Chapter2Title: 'Chapter Two' + ' - ' + getRandom10Digits(),
    Chapter2TitleEdited: 'Chapter Two Edited' + ' - ' + getRandom10Digits(),

    Paragraph1Title: 'Para One' + ' - ' + getRandom10Digits(),
    Paragraph1TitleEdited: 'Para One Edited' + ' - ' + getRandom10Digits(),
    Paragraph2Title: 'Para Two' + ' - ' + getRandom10Digits(),
    Paragraph2TitleEdited: 'Para Two Edited' + ' - ' + getRandom10Digits(),

    Glossery1Title: 'Glossery One' + ' - ' + getRandom10Digits(),
    Glossery1TitleEdited: 'Glossery One Edited' + ' - ' + getRandom10Digits(),
    Glossery2Title: 'Glossery Two' + ' - ' + getRandom10Digits(),
    Glossery2TitleEdited: 'Glossery Two Edited' + ' - ' + getRandom10Digits(),
  },

  Consultation: {
    title: 'Automated Test - New sample Consultation title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Consultation title' + ' - ' + getTimestamp(),
    datePublished: '2025-12-31',
    datePublishedEdited: '2023-01-01',
    consultationSiteTopic: 'Diving',
    consultationSiteTopicEdited: 'First aid at work',
    consultationSiteTopic2: 'COMAH',
    consultationSiteTopic2Edited: '- None -',
    existingRemoteDocumentName: 'HSENI Annual Report and Statement of Accounts 2025-26',
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    summary: 'This is new consultation summary',
    summaryEdited: 'This is edited consultation summary',
    startDate: formattedStartDate,
    startDateEdited: formattedStartDate18MonthsEarlier,
    startTime: '00:00:00',
    startTimeEdited: '10:00:00',
    endDate: formattedEndDate,
    endDateEdited: formattedEndDate18MonthsEarlier,
    endTime: '23:59:59',
    endTimeEdited: '17:00:00',
    body: 'This is new consultation body field',
    bodyEdited: 'This is edited consultation body field',
    respondeOnline: 'Competent authority guidance on heavy fuel oil (HFO)',
    respondeOnlineEdited: 'https://www.nidirect.gov.uk',
    emailAddress: 'test@test.com',
    emailAddressEdited: 'automated@test.com',
    postalAddress: 'Stormont Estate Upper Newtownards Road Belfast BT4 3SH',
    postalAddressEdited: 'NICS Library Service Craigantlet Buildings Stoney LE3 3SX',
    verifyStartDateAndTime: verifyConsultationStartDate + ', 12.00 am',
    verifyEndDateAndTime: verifyConsultationEndDate + ', 11.59 pm',
    verifyEditedStartDateAndTime: formatConsultationDate(formattedStartDate18MonthsEarlier) + ', 10.00 am',
    verifyEditedEndDateAndTime: formatConsultationDate(formattedEndDate18MonthsEarlier) + ', 5.00 pm',
    verifyStartDate: verifyConsultationStartDate,
    verifyEndDate: verifyConsultationEndDate,
    futureStartDate: formattedFutureStartDate,
    verifyFutureStartDate: verifyFutureStartDateFormated + ', ' + '12.00 am',
  },

  Contact: {
    title: 'Automated Test - New sample Contact title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Contact title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    body: 'This is new contact body field',
    bodyEdited: 'This is edited contact body field',
    statistics: 'People and communities',
    statisticslevel1: 'Census',
    statisticslevel2: 'Census 2031',
    statisticslevel3: 'Census 2031 outline strategy',
    statistics2: 'Crime and justice',
    statisticsEdited: 'Health and social care',
    statisticsEdited2: '- None -',
    researchAndSupport: 'Geography',
    researchAndSupportlevel1: 'Output geography for Census 2011',
    researchAndSupportlevel2: 'Small Areas (Census 2011)',
    researchAndSupport2: 'Research Support',
    researchAndSupportEdited: '- None -',
    researchAndSupportEdited2: '- None -',
    mapName: 'Belfast City Hall',
    mapLatitude: '54.5966',
    mapLongitude: ' -5.9299',
    mapLatitudeEdited: '51.4994794',
    mapLongitudeEdited: '-0.1248092',
    mapNameEdited: 'Stormount',
    mapLocationModalName: 'Stormount',
  },

  Gallery: {
    title: 'Automated Test - New sample Gallery title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Gallery title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    areaOfExpertise: 'Animal Health and Welfare',
    areaOfExpertise2: 'Food Quality and Safety',
    areaOfExpertiseEdited: '- None -',
    areaOfExpertise2Edited: 'Environmental Protection',
    summary: 'This is a new Gallery summary',
    summaryEdited: 'This is a edited Gallery summary',
    body: 'This is a new Gallery body content',
    bodyEdited: 'This is a edited Gallery body content',
    favourite: false,
  },

  Feature: {
    title: 'Automated Test - New sample Feature title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Feature title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    linkURL: 'Latest News - Don’t let farming take your breath away',
    linkURLEdited: 'https://www.nidirect.gov.uk',
    teaser: 'This is a new Feature teaser content.',
    teaserEdited: 'This is an edited Feature teaser content.',
  },

  Link: {
    title: 'Automated Test - New Sample Link title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited Sample Link title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    linkURL: 'Measuring tourism locally - minutes',
    linkURLEdited: 'https://www.nidirect.gov.uk',
    linkType: LINK_TYPES[0] as typeof LINK_TYPES[number],
    linkTypeEdited: LINK_TYPES[1] as typeof LINK_TYPES[number],
    topics: [
      'Work, pay and benefits',
      'NI Civil Service Human Resources',
      'Statistics Charter',
      'WSA Data Governance and Confidentiality Statement'
    ],
    topicsEdited: [
      'Service Unavailable',
      'Education and skills',
      'Education and skills'
    ],
  },

  News: {
    title: 'Automated Test - New sample News title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample News title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    newsType: 'News story',
    newsTypeEdited: 'Press release',
    topics: [
      'Work, pay and benefits',
      'NI Civil Service Human Resources',
      'Statistics Charter',
      'WSA Data Governance and Confidentiality Statement'
    ],
    topicsEdited: [
      'Service Unavailable',
      'Education and skills',
      'Education and skills'
    ],
    publicationDate: '2026-11-02',
    introductoryParagraph: 'This is a new introductory paragraph',
    introductoryParagraphEdited: 'This is a edited introductory paragraph',
    publicationDateEdited: '2025-12-31',
    teaser: 'This is a new news teaser',
    teaserEdited: 'This is a edited news teaser',
    body: 'This is new news body field',
    bodyEdited: 'This is edited news body field',
    notesToEditor: 'This is a new notes to editor',
    notesToEditorEdited: 'This is a edited notes to editor'
  },

  Page: {
    title: 'Automated Test - New sample Page title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Page title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    body: 'This is a new page body content',
    bodyEdited: 'This is an edited page body content',
  },

  Profile: {
    title: 'Automated Test - New sample Profile title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Profile title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    department: 'new Profile department',
    departmentEdited: 'edited Profile department',
    body: 'This is a new Profile body content',
    bodyEdited: 'This is a edited Profile body content',
    summary: 'This is a new Profile summary',
    summaryEdited: 'This is a edited Profile summary',
  },

  ResearcherProfile: {
      researcherTitle: 'Mr',
      researcherTitleEdited: 'Mrs',

      firstName: 'Automated New',
      firstNameEdited: 'Automated Edited',

      surname: 'Surname Researcher New',
      surnameEdited: 'Surname Researcher Edited',

      pronouns: 'He/Him',
      pronounsEdited: 'She/Her',

      jobPosition: 'Lead scientist New',
      jobPositionEdited: 'Lead scientist Edited',

      jobTitle: 'Researcher New',
      jobTitleEdited: 'Researcher Edited',

      location: 'AFBI site',
      locationEdited: 'Ship',

      expertiseExperience: 'New expertise and experience',
      expertiseExperienceEdited: 'Edited expertise and experience',

      researchInterests: 'New research interests',
      researchInterestsEdited: 'Edited research interests',

      keywords: ['Science strategy 1'],
      keywordsEdited: ['Science strategy 2'],

      additionalKeywords: 'New keywords',
      additionalKeywordsEdited: 'edited keywords',

      phdSupervisionsCurrent: '1',
      phdSupervisionsCurrentEdited: '3',

      phdSupervisionsTotal: '2',
      phdSupervisionsTotalEdited: '4',

      affiliationsAndAwards: 'New affiliations and awards',
      affiliationsAndAwardsEdited: 'Edited affiliations and awards',
      
      recentProjects: [
        { url: 'https://example.com/projects/1', linkText: 'Project 1' },
        { url: 'https://example.com/projects/2', linkText: 'Project 2' },
        { url: 'https://example.com/projects/3', linkText: 'Project 3' },
        { url: 'https://example.com/projects/4', linkText: 'Project 4' },
        { url: 'https://example.com/projects/5', linkText: 'Project 5' }
      ] satisfies ResearcherProfileSaveData['recentProjects'],

      recentProjectsEdited: [
        { url: 'https://example.com/edited-projects/1', linkText: 'Edited project 1' },
        { url: 'https://example.com/edited-projects/2', linkText: 'Edited project 2' },
        { url: 'https://example.com/edited-projects/3', linkText: 'Edited project 3' },
        { url: 'https://example.com/edited-projects/4', linkText: 'Edited project 4' },
        { url: 'https://example.com/edited-projects/5', linkText: 'Edited project 5' }
      ] satisfies ResearcherProfileSaveData['recentProjects'],

      phone: '+441111111111',
      phoneEdited: '+442222222222',

      mobile: '+447111111111',
      mobileEdited: '+447222222222',

      email: 'researcher-new@example.com',
      emailEdited: 'researcher-edited@example.com',

      linkedIn: 'https://www.linkedin.com/example',
      linkedInEdited: 'https://www.linkedin.com/example-edited',
      facebook: 'https://www.facebook.com/example',
      facebookEdited: 'https://www.facebook.com/example-edited',
      instagram: 'https://www.instagram.com/example',
      instagramEdited: 'https://www.instagram.com/example-edited',
      x: 'https://x.com/example',
      xEdited: 'https://x.com/example-edited',
      orcid: '1234567812345678',
      orcidEdited: '8765432187654321',
      researchGate: 'https://www.researchgate.net/profile/example',
      researchGateEdited: 'https://www.researchgate.net/profile/example-edited',
      googleScholar: 'https://scholar.google.com/example',
      googleScholarEdited: 'https://scholar.google.com/example-edited',
      revisionLogMessage: 'This is an automated revision log message',
      revisionLogMessageEdited: 'This is an edited automated revision log message'
  },

  Publication: {
    title: 'Automated Test - New sample Publication title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Publication title' + ' - ' + getTimestamp(),
    datePublished: '2025-12-31',
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    lastUpdatedDateEdited: formattedStartDate,
    lastUpdatedTimeEdited: '00:00:00',
    publicationType: 'Circulars',
    publicationTypeEdited: 'Agendas and minutes',
    publicationSeries: '- None -',
    publicationSeriesEdited: '- None -',
    summary: 'This is new Publication summary',
    summaryEdited: 'This is edited Publication summary',
    body: 'This is new news body field',
    bodyEdited: 'This is edited news body field',
    externalPublication: 'https://www.nidirect.gov.uk',
    linkTextPubllication: 'NI Direct',
    externalPublicationEdited: 'https://www.bbc.co.uk',
    linkTextPubllicationEdited: 'BBC News',
    verifyDatePublished: verifyStartDate.toLocaleDateString('en-GB', {
      day: '2-digit',
      month: 'long',
      year: 'numeric'
    }),
    verifyLastUpdatedDate: verifyStartDateFormated,

    series: "",
    seriesEdited: "",

    statistics: [
      'People and communities',
      'Census',
      'Census 2031',
      'Census 2031 outline strategy'
    ],
    statisticsEdited: [
      'Health and social care'
    ],

    research: [
      'Geography'
    ],
    researchEdited: [
      'Research Support',
      'Administrative Data Research Northern Ireland (ADR NI) themed datasets',
      'Business Data for Research (BDR)'
    ],

    //NSMC
    AreaOfCooperation: 'Agriculture',
    Sectors: 'Tourism',
    Type: 'Other'

  },

  SecureMarket: {
    title: 'Automated Test - New sample Secure Market title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Secure Market title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    publishedDate: formattedStartDate,
    publishedDateEdited: formattedStarDateEdited,
    publicationTypes: ['Circulars'],
    publicationTypesEdited: ['Consultation reports'],
    publicationSeries: 'Annual Business Inquiry',
    publicationSeriesEdited: 'Northern Ireland economic trade statistics',
    summary: 'This is new Secure Market summary',
    summaryEdited: 'This is edited Secure Market summary',
    body: 'This is new Secure Market body',
    bodyEdited: 'This is edited Secure Market body',
    externalPublication: 'https://www.nidirect.gov.uk',
    externalPublicationEdited: 'https://www.bbc.co.uk',
    linkText: 'NI Direct',
    linkTextEdited: 'BBC News',
  },

  SecureStatistics: {
    title: 'Automated Test - New sample Secure Statistics title' + ' - ' + getTimestamp(),
    titleEdited: 'Automated Test - Edited sample Secure Statistics title' + ' - ' + getTimestamp(),
    revisionlog: 'This is an automated revision log message',
    revisionlogEdited: 'This is an edited automated revision log message',
    publishedDate: formattedStartDate,
    publishedDateEdited: formattedStarDateEdited,
    publicationTypes: ['Circulars'],
    publicationTypesEdited: ['Consultation reports'],
    publicationSeries: 'Annual Business Inquiry',
    publicationSeriesEdited: 'Northern Ireland economic trade statistics',
    summary: 'This is new Secure Statistics summary',
    summaryEdited: 'This is edited Secure Statistics summary',
    body: 'This is new Secure Statistics body',
    bodyEdited: 'This is edited Secure Statistics body',
    externalPublication: 'https://www.nidirect.gov.uk',
    externalPublicationEdited: 'https://www.bbc.co.uk',
    linkText: 'NI Direct',
    linkTextEdited: 'BBC News',
  },

  MediaLibrary: {
    // getters cache their value until resetMediaLibraryNames() is called, so the same
    // random suffix is reused for create -> edit -> delete within a test, but differs test-to-test
    get audioName() { return cachedName('audioName', 'Audio File Automated'); },
    get audioNameEdited() { return cachedName('audioNameEdited', 'Audio File Automated Edited'); },

    get documentName() { return cachedName('documentName', 'Document File Automated'); },
    get documentNameEdited() { return cachedName('documentNameEdited', 'Document File Automated Edited'); },

    get imageName() { return cachedName('imageName', 'Image File Automated'); },
    get imageNameEdited() { return cachedName('imageNameEdited', 'Image File Automated Edited'); },


    // imageName: 'Image File Automated' + ' - ' + getTimestamp(),
    // imageNameEdited: 'Image File Automated Edited' + ' - ' + getTimestamp(),

    get remoteDocumentName() { return cachedName('remoteDocumentName', 'Remote Document Automated'); },
    get remoteDocumentNameEdited() { return cachedName('remoteDocumentNameEdited', 'Remote Document Automated Edited'); },
    remoteDocument: 'https://www.nidirect.gov.uk/sites/default/files/2026-07/about-savings-and-investment-form-pc1h.pdf',
    remoteDocumentEdited: 'https://www.nidirect.gov.uk/sites/default/files/2026-06/form-of-authority-19-12-17.pdf',

    get remoteVideoName() { return cachedName('remoteVideoName', 'Remote Video Automated'); },
    get remoteVideoNameEdited() { return cachedName('remoteVideoNameEdited', 'Remote Video Automated Edited'); },
    remoteVideoURL: 'https://www.youtube.com/watch?v=thZ21emNdns',
    remoteVideoURLEdited: 'https://www.youtube.com/watch?v=H6k77SXU6cU',

    revision: 'This is an automated Media Library log message',
    revisionEdited: 'This is an automated Media Library log message',

    visibleInMediaLibrary: true,
  },

  duplicated: {
    title: 'Automated Test - New sample Duplication title' + ' - ' + Math.floor(100000 + Math.random() * 900000).toString(),
  }
};

export const galleryImageDetails: GalleryImageValues[] = Array.from({ length: 5 }, (_, i) => ({
  alt: `Gallery Image ${i + 1} alt text`,
  title: `Gallery Image ${i + 1} Title`,
  caption: `This is Gallery Image ${i + 1} Caption`,
  name: `Automated gallery image ${i + 1} Testing`,
}));