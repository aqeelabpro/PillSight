import { Language, TimeOfDay } from '../types';

export interface TranslationStrings {
  appName: string;
  tagline: string;

  // Shared Navigation & Bottom Bar
  navHome: string;
  navListen: string;
  back: string;
  tryAgain: string;
  goBack: string;
  cancel: string;
  save: string;
  savedMessage: string;
  next: string;
  done: string;
  skip: string;
  loadingText: string;

  // S-00 Walkthrough
  walkLangTitle: string;
  walkLangSub: string;
  walkSlide1Title: string;
  walkSlide1Sub: string;
  walkSlide2Title: string;
  walkSlide2Sub: string;
  walkSlide3Title: string;
  walkSlide3Sub: string;
  walkStartBtn: string;

  // Time of day & Units
  morning: string;
  afternoon: string;
  night: string;
  pillSingular: string;
  pillPlural: string;
  todayLabel: string;
  yesterdayLabel: string;
  completedOf: string;

  // S-02 PIN Unlock
  pinTitle: string;
  pinPrompt: string;
  pinUnlockBtn: string;
  pinForgot: string;
  pinWrongError: string;

  // S-03 Assisted Setup
  setupTitle: string;
  setupStep: string;
  setupPhotoHeading: string;
  setupPhotoHint: string;
  setupTakePhoto: string;
  setupChoosePreset: string;
  setupScheduleHeading: string;
  setupContactsHeading: string;
  setupFinish: string;

  // S-04 Home / Today
  homeTitle: string;
  takeNowBtn: string;
  todaysRemaining: string;
  allDoneToday: string;
  dueNowBadge: string;
  snoozedBadge: string;
  takenBadge: string;
  tileMyMedicines: string;
  tilePastDays: string;
  tileFamilyHelp: string;
  tileSettings: string;
  homeEmptyTitle: string;
  homeEmptySub: string;
  homeEmptyBtn: string;
  homeErrorTitle: string;
  homeErrorSub: string;

  // S-05 Take Now
  takeNowTitle: string;
  takenBtn: string;
  notNowBtn: string;
  notNowSub: string;
  alreadyTakenNotice: string;
  lastTakenPrefix: string;
  savingDose: string;
  saveErrorTitle: string;
  saveErrorSub: string;

  // S-06 Dose Confirmation
  confirmTitle: string;
  confirmHeading: string;
  nextDoseToday: string;
  noMoreDosesToday: string;

  // S-07 My Medicines
  myMedsTitle: string;
  noPhotoMatchPrompt: string;
  callPharmacistBtn: string;
  addMedicineBtn: string;
  myMedsEmptyTitle: string;
  myMedsEmptySub: string;
  myMedsErrorTitle: string;
  myMedsErrorSub: string;

  // S-08 Medicine Detail
  whenToTake: string;
  remainingPillsLabel: string;
  editMedicineBtn: string;
  undoDoseBtn: string;
  todaysStatusLabel: string;

  // S-09 Add / Edit Medicine
  addMedTitle: string;
  editMedTitle: string;
  step1Photo: string;
  step2When: string;
  step3HowMany: string;
  step4Stock: string;
  medNameLabel: string;
  takePhotoBtn: string;
  pickGalleryBtn: string;
  changePhotoBtn: string;
  deleteMedBtn: string;
  deleteConfirmTitle: string;
  deleteConfirmBody: string;
  permissionDeniedTitle: string;
  permissionDeniedBody: string;
  openPhoneSettingsBtn: string;

  // S-10 Past Days
  pastDaysTitle: string;
  pastDaysLegend: string;
  pastDaysEmptyTitle: string;
  pastDaysEmptySub: string;
  pastDaysOpenToday: string;
  pastDaysErrorTitle: string;
  pastDaysErrorSub: string;
  pastDaysEditHint: string;

  // S-11 Family & Help
  familyHelpTitle: string;
  callPharmacistCard: string;
  tellFamilyCard: string;
  autoAlertHeading: string;
  autoAlertDesc: string;
  runningLowLink: string;

  // S-12 Running Low
  runningLowTitle: string;
  runningLowBanner: string;
  daysLeftSuffix: string;
  tellPharmacistBtn: string;
  laterBtn: string;
  runningLowNote: string;
  runningLowEmptyTitle: string;
  runningLowEmptySub: string;

  // S-13 Settings
  settingsTitle: string;
  textAndVoiceRow: string;
  textAndVoiceSub: string;
  familyNumberRow: string;
  pharmacistNumberRow: string;
  pinRow: string;
  pinOn: string;
  pinOff: string;
  aboutRow: string;
  aboutDesc: string;
  demoSectionTitle: string;
  demoStateLabel: string;
  stateIdeal: string;
  stateEmpty: string;
  stateLoading: string;
  stateError: string;
  resetDemoBtn: string;

  // S-14 Text & Voice
  textVoiceTitle: string;
  textSizeLabel: string;
  textSizeSmall: string;
  textSizeMedium: string;
  textSizeLarge: string;
  textSizeXLarge: string;
  languageLabel: string;
  voiceLabel: string;
  autoSpeakToggle: string;
}

export const TRANSLATIONS: Record<Language, TranslationStrings> = {
  ur: {
    appName: 'پِل سائٹ',
    tagline: 'دوا یاد رکھیں',

    navHome: 'آج',
    navListen: 'سنیے',
    back: 'واپس',
    tryAgain: 'دوبارہ کوشش',
    goBack: 'واپس جائیں',
    cancel: 'منسوخ',
    save: 'محفوظ کریں',
    savedMessage: 'محفوظ ہو گیا',
    next: 'آگے',
    done: 'ہو گیا',
    skip: 'چھوڑیں',
    loadingText: 'لوڈ ہو رہا ہے...',

    walkLangTitle: 'زبان منتخب کریں',
    walkLangSub: 'اپنی پسندیدہ زبان چنیں (آپ بعد میں سیٹنگز سے بدل سکتے ہیں)',
    walkSlide1Title: 'تصویر سے دوا پہچانیں',
    walkSlide1Sub: 'دوا کے پتے کی تصویر لیں یا گیلری سے اپلوڈ کریں — انگریزی نام پڑھنے کی ضرورت نہیں۔',
    walkSlide2Title: 'ہر اسکرین پر آواز سنیں',
    walkSlide2Sub: 'نیچے موجود "سنیے" بٹن دبائیں اور پوری معلومات اردو میں سنیں۔',
    walkSlide3Title: 'محفوظ خوراک اور فوری مدد',
    walkSlide3Sub: 'غلطی سے ڈبل خوراک نہیں ہوگی اور ضرورت پر فارماسسٹ یا گھر والوں کو فوراً کال کریں۔',
    walkStartBtn: 'شروع کریں',

    morning: 'صبح',
    afternoon: 'دوپہر',
    night: 'رات',
    pillSingular: 'گولی',
    pillPlural: 'گولیاں',
    todayLabel: 'آج',
    yesterdayLabel: 'کل',
    completedOf: 'مکمل',

    pinTitle: 'پِن',
    pinPrompt: 'اپنا پِن لکھیں',
    pinUnlockBtn: 'کھولیں',
    pinForgot: 'پِن بھول گئے؟ مدد',
    pinWrongError: 'غلط پِن، دوبارہ کوشش کریں',

    setupTitle: 'مدد سے سیٹ اپ',
    setupStep: 'قدم',
    setupPhotoHeading: 'دوا کی تصویر لیں',
    setupPhotoHint: 'پتے کو سیدھا رکھ کر تصویر لیں یا نمونہ منتخب کریں',
    setupTakePhoto: 'تصویر لیں',
    setupChoosePreset: 'پہلے سے تصویر چنیں',
    setupScheduleHeading: 'دوا کا نام اور وقت',
    setupContactsHeading: 'گھر والے اور فارماسسٹ',
    setupFinish: 'سیٹ اپ مکمل کریں',

    homeTitle: 'آج',
    takeNowBtn: 'ابھی لیں',
    todaysRemaining: 'آج کی باقی دوائیاں',
    allDoneToday: 'آج کی تمام دوائیاں لے لی گئیں',
    dueNowBadge: 'ابھی کا وقت',
    snoozedBadge: '30 منٹ بعد',
    takenBadge: 'لے لی',
    tileMyMedicines: 'میری دوائیاں',
    tilePastDays: 'آج اور پچھلے دن',
    tileFamilyHelp: 'گھر والے / مدد',
    tileSettings: 'سیٹنگز',
    homeEmptyTitle: 'آج کوئی دوا نہیں',
    homeEmptySub: 'ابھی تک کوئی دوا شامل نہیں کی گئی',
    homeEmptyBtn: 'میری دوائیاں کھولیں',
    homeErrorTitle: 'دوا لوڈ نہیں ہوئی',
    homeErrorSub: 'انٹرنیٹ کے بغیر پرانا ریکارڈ دکھایا جا سکتا ہے',

    takeNowTitle: 'ابھی لیں',
    takenBtn: 'لے لی',
    notNowBtn: 'ابھی نہیں',
    notNowSub: '(30 منٹ بعد یاد دلائیں)',
    alreadyTakenNotice: 'یہ خوراک پہلے ہی ریکارڈ ہو چکی ہے',
    lastTakenPrefix: 'پچھلی بار:',
    savingDose: 'محفوظ ہو رہا ہے...',
    saveErrorTitle: 'محفوظ نہیں ہوا',
    saveErrorSub: 'یہ دوا ابھی بھی باقی ہے',

    confirmTitle: 'ہو گیا',
    confirmHeading: 'لے لی',
    nextDoseToday: 'آج کی اگلی دوا',
    noMoreDosesToday: 'آج کی مزید کوئی دوا باقی نہیں',

    myMedsTitle: 'میری دوائیاں',
    noPhotoMatchPrompt: 'پتے سے کوئی تصویر نہیں مل رہی؟',
    callPharmacistBtn: 'فارماسسٹ کو کال کریں',
    addMedicineBtn: 'دوا شامل کریں',
    myMedsEmptyTitle: 'کوئی دوا شامل نہیں',
    myMedsEmptySub: 'گھر والے یا فارماسسٹ تصویر سے دوا شامل کر سکتے ہیں',
    myMedsErrorTitle: 'فہرست نہیں کھلی',
    myMedsErrorSub: 'دوائیاں دکھائی نہیں جا سکیں',

    whenToTake: 'کب لینی ہے',
    remainingPillsLabel: 'باقی گولیاں',
    editMedicineBtn: 'دوا تبدیل کریں',
    undoDoseBtn: 'غلط اندراج واپس کریں',
    todaysStatusLabel: 'آج کی صورتحال',

    addMedTitle: 'دوا شامل کریں',
    editMedTitle: 'دوا تبدیل کریں',
    step1Photo: '1. تصویر',
    step2When: '2. کب لینی ہے',
    step3HowMany: '3. کتنی گولی',
    step4Stock: '4. باقی گولیاں',
    medNameLabel: 'دوا کا نام',
    takePhotoBtn: 'کیمرہ سے تصویر لیں',
    pickGalleryBtn: 'گیلری سے تصویر اپلوڈ کریں',
    changePhotoBtn: 'تصویر اپلوڈ / تبدیل کریں',
    deleteMedBtn: 'دوا حذف کریں',
    deleteConfirmTitle: 'دوا حذف کریں؟',
    deleteConfirmBody: 'یہ دوا اور اس کا آج کا ریکارڈ ہٹ جائے گا۔',
    permissionDeniedTitle: 'کیمرہ کی اجازت نہیں ملی',
    permissionDeniedBody: 'فون کی سیٹنگز سے کیمرہ چالو کریں یا نیچے سے نمونہ تصویر چنیں۔',
    openPhoneSettingsBtn: 'فون سیٹنگز کھولیں',

    pastDaysTitle: 'آج اور پچھلے دن',
    pastDaysLegend: 'بھرا ہوا دائرہ = دوا لے لی',
    pastDaysEmptyTitle: 'ابھی تک کوئی ریکارڈ نہیں',
    pastDaysEmptySub: 'پہلی دوا لینے کے بعد یہاں ریکارڈ دکھے گا',
    pastDaysOpenToday: 'آج کھولیں',
    pastDaysErrorTitle: 'ریکارڈ نہیں ملا',
    pastDaysErrorSub: 'پچھلے دن دکھائے نہیں جا سکے',
    pastDaysEditHint: 'غلط اندراج دوا کی تفصیل سے درست کیا جا سکتا ہے',

    familyHelpTitle: 'گھر والے / مدد',
    callPharmacistCard: 'فارماسسٹ کو کال کریں',
    tellFamilyCard: 'گھر والے کو بتائیں',
    autoAlertHeading: 'خودکار اطلاع',
    autoAlertDesc: 'لگاتار 3 خوراکیں چھوٹ جائیں تو گھر والے کو پیغام جائے گا',
    runningLowLink: 'کم ہونے والی دوائیاں دیکھیں',

    runningLowTitle: 'دوا ختم ہونے والی ہے',
    runningLowBanner: 'دوا ختم ہونے والی ہے',
    daysLeftSuffix: 'دن باقی',
    tellPharmacistBtn: 'فارماسسٹ کو بتائیں',
    laterBtn: 'بعد میں',
    runningLowNote: 'یہ اطلاع ہر دوا کے لیے سیٹنگز میں بند کی جا سکتی ہے',
    runningLowEmptyTitle: 'تمام دوائیاں وافر ہیں',
    runningLowEmptySub: 'کوئی دوا ختم ہونے کے قریب نہیں',

    settingsTitle: 'سیٹنگز',
    textAndVoiceRow: 'تحریر اور آواز',
    textAndVoiceSub: 'تحریر بڑی کریں، زبان بدلیں',
    familyNumberRow: 'گھر والے کا نمبر',
    pharmacistNumberRow: 'فارماسسٹ کا نمبر',
    pinRow: 'پِن',
    pinOn: 'چالو',
    pinOff: 'بند',
    aboutRow: 'ایپ کے بارے میں',
    aboutDesc: 'پِل سائٹ — تصویر اور آواز سے دوا کی یاددہانی (بغیر انٹرنیٹ)',
    demoSectionTitle: 'ٹیسٹنگ / اسٹیٹ موڈ',
    demoStateLabel: 'اسکرین کی حالت منتخب کریں',
    stateIdeal: 'مثالی',
    stateEmpty: 'خالی',
    stateLoading: 'لوڈنگ',
    stateError: 'خرابی',
    resetDemoBtn: 'نمونہ ڈیٹا بحال کریں',

    textVoiceTitle: 'تحریر اور آواز',
    textSizeLabel: 'تحریر کا سائز',
    textSizeSmall: 'چھوٹا',
    textSizeMedium: 'درمیانہ',
    textSizeLarge: 'بڑا',
    textSizeXLarge: 'بہت بڑا',
    languageLabel: 'زبان',
    voiceLabel: 'آواز',
    autoSpeakToggle: 'سنیے خود چالو ہو',
  },

  roman: {
    appName: 'PillSight',
    tagline: 'Dawa yaad rakhein',

    navHome: 'Aaj',
    navListen: 'Suniye',
    back: 'Wapas',
    tryAgain: 'Dobara Koshish',
    goBack: 'Wapas',
    cancel: 'Mansookh',
    save: 'Save',
    savedMessage: 'Saved — mehfooz ho gaya',
    next: 'Aage',
    done: 'Ho Gaya',
    skip: 'Skip',
    loadingText: 'Load ho raha hai...',

    walkLangTitle: 'Zubaan Chunein',
    walkLangSub: 'Apni pasandida zubaan chunein (baad mein Settings se badal sakte hain)',
    walkSlide1Title: 'Tasveer se Dawa Pehchanein',
    walkSlide1Sub: 'Dawa ke patte ki tasveer lein ya gallery se upload karein — English naam parhne ki zaroorat nahi.',
    walkSlide2Title: 'Har Screen par Awaaz Sunein',
    walkSlide2Sub: 'Neeche "Suniye" button dabayein aur poori maloomat awaaz mein sunein.',
    walkSlide3Title: 'Mehfooz Khorak aur Fori Madad',
    walkSlide3Sub: 'Ghalti se double dose nahi hogi aur zaroorat par pharmacist ya ghar walon ko foran call karein.',
    walkStartBtn: 'Shuru Karein',

    morning: 'Subah',
    afternoon: 'Dopahar',
    night: 'Raat',
    pillSingular: 'goli',
    pillPlural: 'goli',
    todayLabel: 'Aaj',
    yesterdayLabel: 'Kal',
    completedOf: 'mukammal',

    pinTitle: 'PIN',
    pinPrompt: 'Apna PIN likhein',
    pinUnlockBtn: 'Kholein',
    pinForgot: 'PIN bhool gaye? Madad',
    pinWrongError: 'Ghalat PIN, dobara koshish karein',

    setupTitle: 'Madad se Setup',
    setupStep: 'Qadam',
    setupPhotoHeading: 'Dawa ki tasveer lein',
    setupPhotoHint: 'Strip ko seedha rakh kar tasveer lein ya sample chunein',
    setupTakePhoto: 'Tasveer Lein',
    setupChoosePreset: 'Pehle se tasveer chunein',
    setupScheduleHeading: 'Dawa ka naam aur waqt',
    setupContactsHeading: 'Ghar wale aur Pharmacist',
    setupFinish: 'Setup Mukammal Karein',

    homeTitle: 'Aaj',
    takeNowBtn: 'Abhi Lein',
    todaysRemaining: 'Aaj ki baqi dawaiyan',
    allDoneToday: 'Aaj ki tamam dawaiyan le li gayin',
    dueNowBadge: 'Abhi ka waqt',
    snoozedBadge: '30 min baad',
    takenBadge: 'Le li',
    tileMyMedicines: 'Meri Dawaiyan',
    tilePastDays: 'Aaj aur Pichle Din',
    tileFamilyHelp: 'Ghar Wale / Madad',
    tileSettings: 'Settings',
    homeEmptyTitle: 'Aaj koi dawa nahi',
    homeEmptySub: 'Abhi tak koi dawa shamil nahi ki gayi',
    homeEmptyBtn: 'Meri Dawaiyan kholein',
    homeErrorTitle: 'Dawa load nahi hui',
    homeErrorSub: 'Internet ke baghair purana record dikhaya ja sakta hai',

    takeNowTitle: 'Abhi Lein',
    takenBtn: 'Le Li',
    notNowBtn: 'Abhi Nahi',
    notNowSub: '(30 min baad yaad dilayein)',
    alreadyTakenNotice: 'Yeh dose pehle hi record ho chuki hai',
    lastTakenPrefix: 'Pichli baar:',
    savingDose: 'Save ho raha hai...',
    saveErrorTitle: 'Save nahi hua',
    saveErrorSub: 'Yeh dose abhi bhi baqi hai',

    confirmTitle: 'Ho Gaya',
    confirmHeading: 'Le li',
    nextDoseToday: 'Aaj ki agli dawa',
    noMoreDosesToday: 'Aaj ki mazeed koi dawa baqi nahi',

    myMedsTitle: 'Meri Dawaiyan',
    noPhotoMatchPrompt: 'Strip se koi tasveer nahi mil rahi?',
    callPharmacistBtn: 'Pharmacist ko Call Karein',
    addMedicineBtn: 'Dawa Shamil Karein',
    myMedsEmptyTitle: 'Koi dawa shamil nahi',
    myMedsEmptySub: 'Ghar wale ya pharmacist tasveer se dawa shamil kar sakte hain',
    myMedsErrorTitle: 'List nahi khuli',
    myMedsErrorSub: 'Dawaiyan dikhayi nahi ja sakin',

    whenToTake: 'Kab leni hai',
    remainingPillsLabel: 'Baqi goliyan',
    editMedicineBtn: 'Dawa Tabdeel Karein',
    undoDoseBtn: 'Ghalat entry wapas karein',
    todaysStatusLabel: 'Aaj ki haalat',

    addMedTitle: 'Dawa Shamil Karein',
    editMedTitle: 'Dawa Tabdeel Karein',
    step1Photo: '1. Tasveer',
    step2When: '2. Kab leni hai',
    step3HowMany: '3. Kitni goli',
    step4Stock: '4. Baqi goliyan',
    medNameLabel: 'Dawa ka naam',
    takePhotoBtn: 'Camera se Tasveer Lein',
    pickGalleryBtn: 'Gallery se Upload Karein',
    changePhotoBtn: 'Tasveer Upload / Tabdeel Karein',
    deleteMedBtn: 'Dawa khatam karein',
    deleteConfirmTitle: 'Dawa khatam karein?',
    deleteConfirmBody: 'Yeh dawa aur iska record list se hat jayega.',
    permissionDeniedTitle: 'Camera ki ijazat nahi mili',
    permissionDeniedBody: 'Phone settings se camera on karein ya neeche se sample tasveer chunein.',
    openPhoneSettingsBtn: 'Settings Kholein',

    pastDaysTitle: 'Aaj aur Pichle Din',
    pastDaysLegend: 'Bhara hua gol = dawa le li',
    pastDaysEmptyTitle: 'Abhi tak koi record nahi',
    pastDaysEmptySub: 'Pehli dawa lene ke baad yahan record dikhega',
    pastDaysOpenToday: 'Aaj kholein',
    pastDaysErrorTitle: 'Record nahi mila',
    pastDaysErrorSub: 'Pichle din dikhaye nahi ja sake',
    pastDaysEditHint: 'Ghalat entry Medicine Detail se theek hoti hai',

    familyHelpTitle: 'Ghar Wale / Madad',
    callPharmacistCard: 'Pharmacist ko Call',
    tellFamilyCard: 'Ghar Wale ko Batayein',
    autoAlertHeading: 'Khud-kar ittila',
    autoAlertDesc: 'Lagatar 3 dose chhoot jayein to ghar wale ko message jayega',
    runningLowLink: 'Running Low dawaiyan dekhein',

    runningLowTitle: 'Running Low',
    runningLowBanner: 'dawa khatam hone wali hai',
    daysLeftSuffix: 'din baqi',
    tellPharmacistBtn: 'Pharmacist ko Batayein',
    laterBtn: 'Baad Mein',
    runningLowNote: 'Yeh ittila har dawa ke liye Settings mein band ki ja sakti hai',
    runningLowEmptyTitle: 'Sab dawaiyan mojood hain',
    runningLowEmptySub: 'Koi dawa khatam hone ke qareeb nahi',

    settingsTitle: 'Settings',
    textAndVoiceRow: 'Text & Voice',
    textAndVoiceSub: 'Text bara karein, zubaan badlein',
    familyNumberRow: 'Ghar Wale ka Number',
    pharmacistNumberRow: 'Pharmacist ka Number',
    pinRow: 'PIN',
    pinOn: 'Chalu',
    pinOff: 'Band',
    aboutRow: 'App ke baare mein',
    aboutDesc: 'PillSight — tasveer aur awaaz se dawa yaad rakhne ki app',
    demoSectionTitle: 'Testing / Screen States',
    demoStateLabel: 'Screen ki haalat chunein',
    stateIdeal: 'Misali',
    stateEmpty: 'Khaali',
    stateLoading: 'Loading',
    stateError: 'Kharabi',
    resetDemoBtn: 'Sample Data Reset Karein',

    textVoiceTitle: 'Text & Voice',
    textSizeLabel: 'Text ka size',
    textSizeSmall: 'Chhota',
    textSizeMedium: 'Darmiyana',
    textSizeLarge: 'Bara',
    textSizeXLarge: 'Bohat Bara',
    languageLabel: 'Zubaan',
    voiceLabel: 'Awaaz',
    autoSpeakToggle: 'Suniye khud chalu ho',
  },

  en: {
    appName: 'PillSight',
    tagline: 'Remember your medicine',

    navHome: 'Today',
    navListen: 'Listen',
    back: 'Back',
    tryAgain: 'Try Again',
    goBack: 'Go Back',
    cancel: 'Cancel',
    save: 'Save',
    savedMessage: 'Saved',
    next: 'Next',
    done: 'Done',
    skip: 'Skip',
    loadingText: 'Loading...',

    walkLangTitle: 'Choose Your Language',
    walkLangSub: 'Pick your preferred language (you can change this later in Settings)',
    walkSlide1Title: 'Identify Medicines by Photo',
    walkSlide1Sub: 'Take a photo or upload from your gallery — no need to read or type English medicine names.',
    walkSlide2Title: 'Listen on Every Screen',
    walkSlide2Sub: 'Tap the "Listen" button at the bottom anytime to hear instructions read aloud.',
    walkSlide3Title: 'Safe Dosing & Quick Help',
    walkSlide3Sub: 'Prevents accidental double doses and lets you call your pharmacist or family in one tap.',
    walkStartBtn: 'Get Started',

    morning: 'Morning',
    afternoon: 'Afternoon',
    night: 'Night',
    pillSingular: 'pill',
    pillPlural: 'pills',
    todayLabel: 'Today',
    yesterdayLabel: 'Yesterday',
    completedOf: 'completed',

    pinTitle: 'PIN',
    pinPrompt: 'Enter your PIN',
    pinUnlockBtn: 'Unlock',
    pinForgot: 'Forgot PIN? Help',
    pinWrongError: 'Incorrect PIN, please try again',

    setupTitle: 'Assisted Setup',
    setupStep: 'Step',
    setupPhotoHeading: 'Take a photo of the medicine',
    setupPhotoHint: 'Hold the strip straight and capture a clear photo',
    setupTakePhoto: 'Take Photo',
    setupChoosePreset: 'Choose Sample Photo',
    setupScheduleHeading: 'Medicine Name & Schedule',
    setupContactsHeading: 'Family & Pharmacist',
    setupFinish: 'Finish Setup',

    homeTitle: 'Today',
    takeNowBtn: 'Take Now',
    todaysRemaining: "Today's Remaining Medicines",
    allDoneToday: 'All medicines taken for today',
    dueNowBadge: 'Due Now',
    snoozedBadge: 'In 30 min',
    takenBadge: 'Taken',
    tileMyMedicines: 'My Medicines',
    tilePastDays: 'Today & Past Days',
    tileFamilyHelp: 'Family & Help',
    tileSettings: 'Settings',
    homeEmptyTitle: 'No medicines today',
    homeEmptySub: 'No medicines have been added yet',
    homeEmptyBtn: 'Open My Medicines',
    homeErrorTitle: 'Could not load medicines',
    homeErrorSub: 'Offline records can still be viewed',

    takeNowTitle: 'Take Now',
    takenBtn: 'Taken',
    notNowBtn: 'Not Now',
    notNowSub: '(Remind again in 30 min)',
    alreadyTakenNotice: 'This dose was already recorded',
    lastTakenPrefix: 'Last taken:',
    savingDose: 'Saving...',
    saveErrorTitle: 'Could not save',
    saveErrorSub: 'This dose is still due',

    confirmTitle: 'Done',
    confirmHeading: 'Taken',
    nextDoseToday: 'Next medicine today',
    noMoreDosesToday: 'No more doses left today',

    myMedsTitle: 'My Medicines',
    noPhotoMatchPrompt: 'No photo matches the strip in hand?',
    callPharmacistBtn: 'Call Pharmacist',
    addMedicineBtn: 'Add Medicine',
    myMedsEmptyTitle: 'No medicines added',
    myMedsEmptySub: 'Family or pharmacist can add medicines with a photo',
    myMedsErrorTitle: 'Could not open list',
    myMedsErrorSub: 'Unable to display medicines',

    whenToTake: 'When to take',
    remainingPillsLabel: 'Remaining pills',
    editMedicineBtn: 'Edit Medicine',
    undoDoseBtn: 'Undo Today Intake',
    todaysStatusLabel: "Today's Status",

    addMedTitle: 'Add Medicine',
    editMedTitle: 'Edit Medicine',
    step1Photo: '1. Photo',
    step2When: '2. When to take',
    step3HowMany: '3. How many pills',
    step4Stock: '4. Remaining stock',
    medNameLabel: 'Medicine Name',
    takePhotoBtn: 'Take Photo (Camera)',
    pickGalleryBtn: 'Upload Photo (Gallery)',
    changePhotoBtn: 'Upload / Change Photo',
    deleteMedBtn: 'Delete Medicine',
    deleteConfirmTitle: 'Delete this medicine?',
    deleteConfirmBody: 'This medicine and its schedule will be removed from your list.',
    permissionDeniedTitle: 'Camera permission needed',
    permissionDeniedBody: 'Allow camera access in phone settings, or choose a sample photo below.',
    openPhoneSettingsBtn: 'Open Settings',

    pastDaysTitle: 'Today & Past Days',
    pastDaysLegend: 'Filled circle = dose taken',
    pastDaysEmptyTitle: 'No history yet',
    pastDaysEmptySub: 'Your record will appear after taking your first dose',
    pastDaysOpenToday: 'Open Today',
    pastDaysErrorTitle: 'Record not found',
    pastDaysErrorSub: 'Could not load past days',
    pastDaysEditHint: 'Wrong entries can be corrected from Medicine Detail',

    familyHelpTitle: 'Family & Help',
    callPharmacistCard: 'Call Pharmacist',
    tellFamilyCard: 'Tell Family',
    autoAlertHeading: 'Automatic Alert',
    autoAlertDesc: 'If 3 consecutive doses are missed, family will be notified',
    runningLowLink: 'View Running Low Medicines',

    runningLowTitle: 'Running Low',
    runningLowBanner: 'medicine running low',
    daysLeftSuffix: 'days left',
    tellPharmacistBtn: 'Tell Pharmacist',
    laterBtn: 'Later',
    runningLowNote: 'Alerts can be turned off per medicine in Settings',
    runningLowEmptyTitle: 'All medicines stocked',
    runningLowEmptySub: 'No medicine is running low',

    settingsTitle: 'Settings',
    textAndVoiceRow: 'Text & Voice',
    textAndVoiceSub: 'Make text larger, change language',
    familyNumberRow: 'Family Number',
    pharmacistNumberRow: 'Pharmacist Number',
    pinRow: 'PIN',
    pinOn: 'On',
    pinOff: 'Off',
    aboutRow: 'About App',
    aboutDesc: 'PillSight — Photo & Voice Medication Adherence (Offline-First)',
    demoSectionTitle: 'Testing / Screen States',
    demoStateLabel: 'Select screen state',
    stateIdeal: 'Ideal',
    stateEmpty: 'Empty',
    stateLoading: 'Loading',
    stateError: 'Error',
    resetDemoBtn: 'Reset Sample Data',

    textVoiceTitle: 'Text & Voice',
    textSizeLabel: 'Text Size',
    textSizeSmall: 'Small',
    textSizeMedium: 'Medium',
    textSizeLarge: 'Large',
    textSizeXLarge: 'Extra Large',
    languageLabel: 'Language',
    voiceLabel: 'Voice',
    autoSpeakToggle: 'Auto-speak on screen open',
  },
};

export function getTimeOfDayLabel(t: TimeOfDay, lang: Language): string {
  return TRANSLATIONS[lang][t];
}
