const CREATOR_LANG_KEY = 'callsheet_creator_lang';
const VIEWER_LANG_KEY = 'callsheet_viewer_lang';
const THEME_KEY = 'callsheet_theme';

export function loadLanguagePreference(isViewer) {
  try {
    const key = isViewer ? VIEWER_LANG_KEY : CREATOR_LANG_KEY;
    const saved = localStorage.getItem(key);
    return saved === 'ml' ? 'ml' : 'en';
  } catch {
    return 'en';
  }
}

export function saveLanguagePreference(isViewer, lang) {
  try {
    const key = isViewer ? VIEWER_LANG_KEY : CREATOR_LANG_KEY;
    localStorage.setItem(key, lang === 'ml' ? 'ml' : 'en');
  } catch {
    // Ignore storage errors
  }
}

export function loadThemePreference() {
  try {
    const saved = localStorage.getItem(THEME_KEY);
    return saved === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveThemePreference(theme) {
  try {
    localStorage.setItem(THEME_KEY, theme === 'dark' ? 'dark' : 'light');
  } catch {
    // Ignore storage errors
  }
}

export const TRANSLATIONS = {
  en: {
    appName: 'Call Sheet Manager',
    navAriaLabel: 'Primary navigation',
    viewSwitcherAriaLabel: 'View switcher',
    creatorTab: 'Creator',
    viewerTab: 'Viewer',
    langSwitcherAriaLabel: 'Language selector',
    langEnglish: 'English',
    langMalayalam: 'മലയാളം',
    themeToggleToDark: 'Switch to Dark Mode',
    themeToggleToLight: 'Switch to Light Mode',
    lightMode: 'Light',
    darkMode: 'Dark',

    // Creator Page
    creatorTitle: 'Call Sheet Creator',
    creatorSubtitle: 'Manage production details, cast call times, and scene-cast schedules.',
    saveCallSheet: 'Save Call Sheet',
    saveChanges: 'Save Changes',
    previewCallSheet: 'Preview Call Sheet',
    saveSuccessMessage:
      'Call sheet saved. Click Preview Call Sheet to view, download, or share the PDF.',

    // Save Status
    statusSaved: 'Saved',
    statusUnsaved: 'Unsaved changes',
    statusLastSaved: 'Last saved:',
    statusNotSaved: 'Not saved yet',

    // Validation
    errShootDateRequired: 'Shoot date is required.',
    errLocationRequired: 'Shooting location is required.',
    errGeneralCrewCallRequired: 'General crew call is required.',
    errCastRequired: 'Add at least one cast member before saving.',
    errSceneRequired: 'Add at least one scene before saving.',
    errCastFieldsRequired:
      'Please enter actor name, character name, and individual call time.',
    errSceneFieldsRequired:
      'Please enter scene number, description, and shooting time.',
    errDuplicateScene: (num) =>
      `Scene "${num}" already exists in this call sheet.`,

    // 1. Shoot Info Form
    shootInfoHeading: '1. Production and Shooting Information',
    shootInfoSubtitle:
      'Set the shoot day, call times, location, and key production leads.',
    productionNameLabel: 'Production Name',
    shootDayLabel: 'Shoot Day',
    shootDayPlaceholder: 'e.g., Shoot Day 02',
    shootDateLabel: 'Shoot Date',
    generalCrewCallLabel: 'General Crew Call',
    shootingCallLabel: 'Shooting Call',
    estimatedWrapLabel: 'Estimated Wrap',
    shootingLocationLabel: 'Shooting Location',
    shootingLocationPlaceholder: 'e.g., Fort Kochi Heritage Street',
    directorNameLabel: 'Director Name',
    directorNamePlaceholder: 'e.g., Tharun Moorthy',
    productionManagerNameLabel: 'Production Manager Name',
    productionManagerNamePlaceholder: 'e.g., Rajesh Krishnan',

    // 2. Cast Management
    castSectionHeading: '2. Cast Management',
    castSectionSubtitle:
      'Add actors with automatic cast numbers, call times, makeup, and on-set times.',
    actorNameLabel: 'Actor Name',
    actorNamePlaceholder: 'e.g., Mohanlal',
    characterNameLabel: 'Character Name',
    characterNamePlaceholder: 'e.g., Benz',
    callTimeLabel: 'Call Time',
    makeupTimeLabel: 'Makeup Time',
    onSetTimeLabel: 'On Set Time',
    optionalTag: '(optional)',
    addCastBtn: 'Add Cast Member',
    updateCastBtn: 'Update Cast Member',
    cancelBtn: 'Cancel',
    noCastTitle: 'No cast members added yet',
    noCastSubtitle:
      'Add actors above. Cast numbers are assigned automatically for scene references.',
    castColNo: 'No.',
    castColActor: 'Actor',
    castColCharacter: 'Character',
    castColCall: 'Call',
    castColMakeup: 'Makeup',
    castColOnSet: 'On Set',
    colActions: 'Actions',
    castRolePrefix: 'as',
    editAriaPrefix: 'Edit',
    deleteAriaPrefix: 'Delete',

    // 3. Scene Schedule
    sceneSectionHeading: '3. Scene Schedule',
    sceneSectionSubtitle:
      'Associate participating cast members with each scene. Sorted chronologically.',
    sceneNumberLabel: 'Scene Number',
    sceneNumberPlaceholder: 'e.g., 3',
    sceneDescriptionLabel: 'Scene Description',
    sceneDescriptionPlaceholder: 'e.g., Fight scene',
    sceneDescriptionMlLabel: 'Scene Description (Malayalam)',
    sceneDescriptionMlPlaceholder: 'e.g., സംഘട്ടന രംഗം',
    shootingTimeLabel: 'Shooting Time',
    participatingCastLabel: 'Participating Cast',
    noCastForSceneHint:
      'Add cast members in Cast Management above to associate them with this scene.',
    addSceneBtn: 'Add Scene',
    updateSceneBtn: 'Update Scene',
    noScenesTitle: 'No scenes added yet',
    noScenesSubtitle:
      'Add scenes above. They will be sorted chronologically by shooting time.',
    sceneColTime: 'Time',
    sceneColScene: 'Scene',
    sceneColDescription: 'Description',
    sceneColCast: 'Cast',
    sceneLabelPrefix: 'Scene',

    // Preview & Viewer
    previewNoDataTitle: 'No Saved Call Sheet Yet',
    previewNoDataBody:
      'Save a call sheet in the Creator Dashboard first. Once saved, you can preview, download, and share it as a PDF here.',
    backToCreator: 'Back to Creator',
    editCallSheet: 'Edit Call Sheet',
    downloadPdf: 'Download PDF',
    sharePdf: 'Share PDF',
    preparingPdf: 'Preparing...',
    shareFallbackNotice:
      'Direct file sharing is not supported on this browser. The PDF has been downloaded instead.',
    viewerNoDataTitle: 'No Saved Call Sheet Available',
    viewerNoDataBody:
      'A call sheet has not been saved yet. Once the production manager saves the daily call sheet in the Creator view, it will be displayed here.',

    // Final Call Sheet Layout (Preview, Viewer, PDF)
    dailyCallSheetHeading: 'DAILY CALL SHEET',
    lastUpdatedPrefix: 'Last updated:',
    metaGeneralCrewCall: 'General Crew Call',
    metaShootingCall: 'Shooting Call',
    metaEstimatedWrap: 'Estimated Wrap',
    metaLocation: 'Location',
    metaDirector: 'Director',
    metaProductionManager: 'Production Manager',
    previewSceneSchedule: 'Scene Schedule',
    previewCastReference: 'Cast Number Reference',
    previewCastCallTimes: 'Cast Call Times',

    // Scene Importer
    importScenesOpenBtn: 'Import Scenes',
    importerTitle: 'Import Scenes from Text',
    importerDescription:
      'Paste one scene per line using the format below. Matched cast members will be linked automatically.',
    importerFormatLabel: 'Supported format:',
    importerFormatPattern:
      'Scene Number | Shooting Time | Scene Description | Cast Members',
    importerSampleLabel: 'Example:',
    importerTextareaLabel: 'Scene list text',
    importerTextareaPlaceholder:
      '01 | 08:00 AM | Hero enters the house | Mohanlal, Actor B\n02 | 09:30 AM | Conversation at the tea shop | Mohanlal',
    parseScenesBtn: 'Parse Scenes',
    confirmImportBtn: 'Import Scenes',
    importerStatusValid: 'Valid',
    importerStatusInvalid: 'Invalid',
    importerColStatus: 'Status',
    importerReadyCount: (count) =>
      `${count} valid ${count === 1 ? 'scene' : 'scenes'} ready to import`,
    importerSkippedCount: (count) => `${count} invalid/duplicate skipped`,
    importerNoLinesError: 'Please paste at least one scene line to parse.',
    importerSuccessMessage: (count) =>
      `${count} ${count === 1 ? 'scene' : 'scenes'} imported into Scene Schedule. Click Save Changes to persist.`,
    errImportInvalidFormat:
      'Invalid format. Use: Scene Number | Shooting Time | Description | Cast',
    errImportMissingSceneNumber: 'Scene number is required.',
    errImportInvalidTime: 'Invalid shooting time (e.g., 08:00 AM or 14:30).',
    errImportMissingDescription: 'Scene description is required.',
    errImportDuplicateScene: (num) =>
      `Duplicate scene "${num}" (skipped).`,
    errImportUnknownCast: (names) =>
      `Unknown cast member(s): ${names}`,
  },

  ml: {
    appName: 'കോൾ ഷീറ്റ് മാനേജർ',
    navAriaLabel: 'പ്രധാന നാവിഗേഷൻ',
    viewSwitcherAriaLabel: 'വ്യൂ മാറ്റുക',
    creatorTab: 'ക്രിയേറ്റർ',
    viewerTab: 'വ്യൂവർ',
    langSwitcherAriaLabel: 'ഭാഷ തിരഞ്ഞെടുക്കുക',
    langEnglish: 'English',
    langMalayalam: 'മലയാളം',
    themeToggleToDark: 'ഡാർക്ക് മോഡിലേക്ക് മാറ്റുക',
    themeToggleToLight: 'ലൈറ്റ് മോഡിലേക്ക് മാറ്റുക',
    lightMode: 'ലൈറ്റ്',
    darkMode: 'ഡാർക്ക്',

    // Creator Page
    creatorTitle: 'കോൾ ഷീറ്റ് ക്രിയേറ്റർ',
    creatorSubtitle:
      'പ്രൊഡക്ഷൻ വിവരങ്ങളും അഭിനേതാക്കളുടെ സമയവും രംഗങ്ങളുടെ പട്ടികയും ക്രമീകരിക്കുക.',
    saveCallSheet: 'കോൾ ഷീറ്റ് സേവ് ചെയ്യുക',
    saveChanges: 'മാറ്റങ്ങൾ സേവ് ചെയ്യുക',
    previewCallSheet: 'പ്രിവ്യൂ കാണുക',
    saveSuccessMessage:
      'കോൾ ഷീറ്റ് സേവ് ചെയ്തു. PDF കാണാനോ ഡൗൺലോഡ് ചെയ്യാനോ ഷെയർ ചെയ്യാനോ പ്രിവ്യൂ ക്ലിക്ക് ചെയ്യുക.',

    // Save Status
    statusSaved: 'സേവ് ചെയ്തു',
    statusUnsaved: 'സേവ് ചെയ്യാത്ത മാറ്റങ്ങൾ',
    statusLastSaved: 'അവസാനം സേവ് ചെയ്തത്:',
    statusNotSaved: 'ഇതുവരെ സേവ് ചെയ്തിട്ടില്ല',

    // Validation
    errShootDateRequired: 'ഷൂട്ടിംഗ് തീയതി ആവശ്യമാണ്.',
    errLocationRequired: 'ലൊക്കേഷൻ ആവശ്യമാണ്.',
    errGeneralCrewCallRequired: 'ക്രൂ അംഗങ്ങളുടെ റിപ്പോർട്ടിംഗ് സമയം ആവശ്യമാണ്.',
    errCastRequired: 'സേവ് ചെയ്യുന്നതിന് മുമ്പ് കുറഞ്ഞത് ഒരു അഭിനേതാവിനെയെങ്കിലും ചേർക്കുക.',
    errSceneRequired: 'സേവ് ചെയ്യുന്നതിന് മുമ്പ് കുറഞ്ഞത് ഒരു രംഗമെങ്കിലും ചേർക്കുക.',
    errCastFieldsRequired:
      'നടന്റെ പേര്, കഥാപാത്രത്തിന്റെ പേര്, റിപ്പോർട്ടിംഗ് സമയം എന്നിവ നൽകുക.',
    errSceneFieldsRequired:
      'രംഗ നമ്പർ, രംഗത്തിന്റെ വിവരണം, ചിത്രീകരണ സമയം എന്നിവ നൽകുക.',
    errDuplicateScene: (num) =>
      `"${num}" എന്ന രംഗ നമ്പർ ഈ കോൾ ഷീറ്റിൽ ഇതിനകം ഉണ്ട്.`,

    // 1. Shoot Info Form
    shootInfoHeading: '1. പ്രൊഡക്ഷൻ & ഷൂട്ടിംഗ് വിവരങ്ങൾ',
    shootInfoSubtitle:
      'ഷൂട്ടിംഗ് ദിവസം, സമയക്രമം, ലൊക്കേഷൻ, പ്രധാന അണിയറപ്രവർത്തകർ എന്നിവ നൽകുക.',
    productionNameLabel: 'പ്രൊഡക്ഷൻ പേര്',
    shootDayLabel: 'ഷൂട്ടിംഗ് ദിവസം',
    shootDayPlaceholder: 'ഉദാ: ഷൂട്ടിംഗ് ദിവസം 02',
    shootDateLabel: 'ഷൂട്ടിംഗ് തീയതി',
    generalCrewCallLabel: 'ക്രൂ അംഗങ്ങളുടെ റിപ്പോർട്ടിംഗ് സമയം',
    shootingCallLabel: 'ഷൂട്ടിംഗ് ആരംഭ സമയം',
    estimatedWrapLabel: 'പ്രതീക്ഷിക്കുന്ന ഷൂട്ടിംഗ് അവസാന സമയം',
    shootingLocationLabel: 'ലൊക്കേഷൻ',
    shootingLocationPlaceholder: 'ഉദാ: ഫോർട്ട് കൊച്ചി ഹെറിറ്റേജ് സ്ട്രീറ്റ്',
    directorNameLabel: 'സംവിധായകൻ',
    directorNamePlaceholder: 'ഉദാ: തരുൺ മൂർത്തി',
    productionManagerNameLabel: 'പ്രൊഡക്ഷൻ മാനേജർ',
    productionManagerNamePlaceholder: 'ഉദാ: രാജേഷ് കൃഷ്ണൻ',

    // 2. Cast Management
    castSectionHeading: '2. അഭിനേതാക്കളുടെ വിവരങ്ങൾ',
    castSectionSubtitle:
      'അഭിനേതാക്കളെ ചേർക്കുക. കാസ്റ്റ് നമ്പറുകൾ സ്വയമേവ നൽകപ്പെടും.',
    actorNameLabel: 'നടന്റെ പേര്',
    actorNamePlaceholder: 'ഉദാ: മോഹൻലാൽ',
    characterNameLabel: 'കഥാപാത്രത്തിന്റെ പേര്',
    characterNamePlaceholder: 'ഉദാ: ബെൻസ്',
    callTimeLabel: 'റിപ്പോർട്ടിംഗ് സമയം',
    makeupTimeLabel: 'മേക്കപ്പ് സമയം',
    onSetTimeLabel: 'സെറ്റിൽ എത്തേണ്ട സമയം',
    optionalTag: '(നിർബന്ധമില്ല)',
    addCastBtn: 'അഭിനേതാവിനെ ചേർക്കുക',
    updateCastBtn: 'വിവരങ്ങൾ പുതുക്കുക',
    cancelBtn: 'റദ്ദാക്കുക',
    noCastTitle: 'അഭിനേതാക്കളെ ഇതുവരെ ചേർത്തിട്ടില്ല',
    noCastSubtitle:
      'മുകളിൽ അഭിനേതാക്കളെ ചേർക്കുക. രംഗങ്ങളിലേക്ക് ചേർക്കാൻ കാസ്റ്റ് നമ്പറുകൾ സ്വയമേവ ലഭിക്കും.',
    castColNo: 'നമ്പർ',
    castColActor: 'അഭിനേതാവ്',
    castColCharacter: 'കഥാപാത്രം',
    castColCall: 'റിപ്പോർട്ടിംഗ്',
    castColMakeup: 'മേക്കപ്പ്',
    castColOnSet: 'സെറ്റിൽ',
    colActions: 'നടപടികൾ',
    castRolePrefix: 'കഥാപാത്രം:',
    editAriaPrefix: 'തിരുത്തുക',
    deleteAriaPrefix: 'നീക്കം ചെയ്യുക',

    // 3. Scene Schedule
    sceneSectionHeading: '3. രംഗങ്ങളുടെ സമയക്രമം',
    sceneSectionSubtitle:
      'ഓരോ രംഗത്തിലും പങ്കെടുക്കുന്ന അഭിനേതാക്കളെ തിരഞ്ഞെടുക്കുക. സമയക്രമം അനുസരിച്ച് അടുക്കിയിരിക്കുന്നു.',
    sceneNumberLabel: 'രംഗ നമ്പർ',
    sceneNumberPlaceholder: 'ഉദാ: 3',
    sceneDescriptionLabel: 'രംഗത്തിന്റെ വിവരണം',
    sceneDescriptionPlaceholder: 'ഉദാ: സംഘട്ടന രംഗം',
    sceneDescriptionMlLabel: 'രംഗത്തിന്റെ വിവരണം (മലയാളം)',
    sceneDescriptionMlPlaceholder: 'ഉദാ: നായകൻ വീട്ടിലേക്ക് പ്രവേശിക്കുന്നു',
    shootingTimeLabel: 'ചിത്രീകരണ സമയം',
    participatingCastLabel: 'പങ്കെടുക്കുന്ന അഭിനേതാക്കൾ',
    noCastForSceneHint:
      'രംഗങ്ങളിലേക്ക് ചേർക്കുന്നതിന് മുമ്പ് മുകളിൽ അഭിനേതാക്കളെ ചേർക്കുക.',
    addSceneBtn: 'രംഗം ചേർക്കുക',
    updateSceneBtn: 'രംഗം പുതുക്കുക',
    noScenesTitle: 'രംഗങ്ങൾ ഇതുവരെ ചേർത്തിട്ടില്ല',
    noScenesSubtitle:
      'മുകളിൽ രംഗങ്ങൾ ചേർക്കുക. ചിത്രീകരണ സമയം അനുസരിച്ച് അവ ക്രമീകരിക്കപ്പെടും.',
    sceneColTime: 'സമയം',
    sceneColScene: 'രംഗം',
    sceneColDescription: 'വിവരണം',
    sceneColCast: 'അഭിനേതാക്കൾ',
    sceneLabelPrefix: 'രംഗം',

    // Preview & Viewer
    previewNoDataTitle: 'സേവ് ചെയ്ത കോൾ ഷീറ്റ് ഇല്ല',
    previewNoDataBody:
      'ആദ്യം ക്രിയേറ്റർ ഡാഷ്‌ബോർഡിൽ ഒരു കോൾ ഷീറ്റ് സേവ് ചെയ്യുക. അതിനുശേഷം ഇവിടെ പ്രിവ്യൂ കാണാനും PDF ഡൗൺലോഡ് ചെയ്യാനും ഷെയർ ചെയ്യാനും സാധിക്കും.',
    backToCreator: 'ക്രിയേറ്ററിലേക്ക് മടങ്ങുക',
    editCallSheet: 'കോൾ ഷീറ്റ് തിരുത്തുക',
    downloadPdf: 'PDF ഡൗൺലോഡ്',
    sharePdf: 'PDF ഷെയർ ചെയ്യുക',
    preparingPdf: 'തയ്യാറാക്കുന്നു...',
    shareFallbackNotice:
      'ഈ ബ്രൗസറിൽ നേരിട്ടുള്ള ഫയൽ ഷെയറിംഗ് പിന്തുണയ്ക്കുന്നില്ല. പകരം PDF ഡൗൺലോഡ് ചെയ്തിട്ടുണ്ട്.',
    viewerNoDataTitle: 'കോൾ ഷീറ്റ് ലഭ്യമല്ല',
    viewerNoDataBody:
      'കോൾ ഷീറ്റ് ഇതുവരെ സേവ് ചെയ്തിട്ടില്ല. പ്രൊഡക്ഷൻ മാനേജർ കോൾ ഷീറ്റ് സേവ് ചെയ്താൽ ഇവിടെ കാണാൻ സാധിക്കും.',

    // Final Call Sheet Layout (Preview, Viewer, PDF)
    dailyCallSheetHeading: 'പ്രതിദിന ഷൂട്ടിംഗ് വിവരങ്ങൾ',
    lastUpdatedPrefix: 'അവസാനം പുതുക്കിയത്:',
    metaGeneralCrewCall: 'ക്രൂ അംഗങ്ങളുടെ റിപ്പോർട്ടിംഗ് സമയം',
    metaShootingCall: 'ഷൂട്ടിംഗ് ആരംഭ സമയം',
    metaEstimatedWrap: 'പ്രതീക്ഷിക്കുന്ന ഷൂട്ടിംഗ് അവസാന സമയം',
    metaLocation: 'ലൊക്കേഷൻ',
    metaDirector: 'സംവിധായകൻ',
    metaProductionManager: 'പ്രൊഡക്ഷൻ മാനേജർ',
    previewSceneSchedule: 'രംഗങ്ങളുടെ സമയക്രമം',
    previewCastReference: 'അഭിനേതാക്കളുടെ നമ്പർ പട്ടിക',
    previewCastCallTimes: 'അഭിനേതാക്കളുടെ റിപ്പോർട്ടിംഗ് സമയം',

    // Scene Importer
    importScenesOpenBtn: 'രംഗങ്ങൾ ഇംപോർട്ട് ചെയ്യുക',
    importerTitle: 'ടെക്സ്റ്റിൽ നിന്ന് രംഗങ്ങൾ ഇംപോർട്ട് ചെയ്യുക',
    importerDescription:
      'താഴെ കാണിച്ചിരിക്കുന്ന രീതിയിൽ ഓരോ വരിയിലും ഓരോ രംഗം വീതം പേസ്റ്റ് ചെയ്യുക. നിലവിലുള്ള അഭിനേതാക്കളുമായി സ്വയമേവ ബന്ധിപ്പിക്കും.',
    importerFormatLabel: 'പിന്തുണയ്ക്കുന്ന രീതി:',
    importerFormatPattern:
      'രംഗ നമ്പർ | ചിത്രീകരണ സമയം | രംഗത്തിന്റെ വിവരണം | അഭിനേതാക്കൾ',
    importerSampleLabel: 'ഉദാഹരണം:',
    importerTextareaLabel: 'രംഗങ്ങളുടെ പട്ടിക',
    importerTextareaPlaceholder:
      '01 | 08:00 AM | നായകൻ വീട്ടിലേക്ക് പ്രവേശിക്കുന്നു | മോഹൻലാൽ, നടൻ ബി\n02 | 09:30 AM | ചായക്കടയിലെ സംഭാഷണം | മോഹൻലാൽ',
    parseScenesBtn: 'പരിശോധിക്കുക (Parse)',
    confirmImportBtn: 'രംഗങ്ങൾ ചേർക്കുക',
    importerStatusValid: 'ശരിയാണ്',
    importerStatusInvalid: 'തെറ്റ്',
    importerColStatus: 'നില',
    importerReadyCount: (count) =>
      `${count} ശരിയായ ${count === 1 ? 'രംഗം' : 'രംഗങ്ങൾ'} ഇംപോർട്ട് ചെയ്യാൻ തയ്യാർ`,
    importerSkippedCount: (count) => `${count} തെറ്റായ/ആവർത്തിച്ച വരികൾ ഒഴിവാക്കി`,
    importerNoLinesError: 'ദയവായി കുറഞ്ഞത് ഒരു രംഗമെങ്കിലും പേസ്റ്റ് ചെയ്യുക.',
    importerSuccessMessage: (count) =>
      `${count} ${count === 1 ? 'രംഗം' : 'രംഗങ്ങൾ'} പട്ടികയിലേക്ക് ചേർത്തു. സേവ് ചെയ്യാൻ "മാറ്റങ്ങൾ സേവ് ചെയ്യുക" ക്ലിക്ക് ചെയ്യുക.`,
    errImportInvalidFormat:
      'രൂപം ശരിയല്ല. ഉപയോഗിക്കുക: രംഗ നമ്പർ | സമയം | വിവരണം | അഭിനേതാക്കൾ',
    errImportMissingSceneNumber: 'രംഗ നമ്പർ ആവശ്യമാണ്.',
    errImportInvalidTime: 'ചിത്രീകരണ സമയം ശരിയല്ല (ഉദാ: 08:00 AM അല്ലെങ്കിൽ 14:30).',
    errImportMissingDescription: 'രംഗത്തിന്റെ വിവരണം ആവശ്യമാണ്.',
    errImportDuplicateScene: (num) =>
      `"${num}" എന്ന രംഗ നമ്പർ ഇതിനകം ഉണ്ട് (ഒഴിവാക്കി).`,
    errImportUnknownCast: (names) =>
      `പട്ടികയിൽ ഇല്ലാത്ത അഭിനേതാക്കൾ: ${names}`,
  },
};

export function getTranslations(lang) {
  return lang === 'ml' ? TRANSLATIONS.ml : TRANSLATIONS.en;
}
