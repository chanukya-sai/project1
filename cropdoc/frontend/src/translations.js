export const translations = {
  en: {
    // App
    appName: "CropDoc",
    tagline: "AI-Powered Crop Disease Detection",

    // Language select screen
    selectLanguage: "Select Your Language",
    selectLanguageSubtitle: "Choose the language you prefer to continue",
    english: "English",
    telugu: "తెలుగు",
    continueBtn: "Continue",

    // Header
    uploadTitle: "Upload Plant Image",
    uploadSubtitle: "Get instant AI-powered disease diagnosis for your crops",
    changeLanguage: "Change Language",

    // Upload area
    dragDrop: "Drag & drop your plant image here",
    orClick: "or click to browse",
    supportedFormats: "Supports: JPEG, PNG, WebP",
    changeImage: "Change Image",

    // Crops info
    supportedCrops: "Supported Crops",
    diseases: "diseases",

    // Buttons
    diagnoseBtn: "Diagnose Disease",
    diagnosing: "Analyzing...",
    newScan: "New Scan",
    downloadReport: "Download Report",

    // Results
    diagnosisResult: "Diagnosis Result",
    detectedDisease: "Detected Disease",
    confidence: "Confidence",
    severity: "Severity",
    visualObservations: "AI Observations",
    symptoms: "Symptoms",
    treatment: "Treatment",
    prevention: "Prevention",
    organicTreatment: "Organic Treatment",
    topPredictions: "Top Predictions",
    healthy: "Healthy",

    // Severity levels
    severityNone: "None",
    severityLow: "Low",
    severityMedium: "Medium",
    severityHigh: "High",
    severityCritical: "Critical",

    // Tips
    tipsTitle: "Tips for Best Results",
    tip1: "Take clear, well-lit photos of affected leaves",
    tip2: "Include both healthy and diseased areas in the photo",
    tip3: "Avoid blurry or dark images",
    tip4: "One leaf per image gives better results",

    // Errors
    errorNoImage: "Please upload an image first",
    errorUpload: "Failed to analyze image. Please try again.",
    errorServer: "Server error. Please check your connection.",

    // Footer
    disclaimer: "CropDoc provides AI-based guidance only. Consult an agricultural expert for critical decisions.",
    poweredBy: "Powered by Claude AI",
  },
  te: {
    // App
    appName: "క్రాప్‌డాక్",
    tagline: "AI ఆధారిత పంట వ్యాధి గుర్తింపు",

    // Language select screen
    selectLanguage: "మీ భాష ఎంచుకోండి",
    selectLanguageSubtitle: "కొనసాగడానికి మీకు ఇష్టమైన భాష ఎంచుకోండి",
    english: "English",
    telugu: "తెలుగు",
    continueBtn: "కొనసాగించండి",

    // Header
    uploadTitle: "మొక్క చిత్రం అప్‌లోడ్ చేయండి",
    uploadSubtitle: "మీ పంటలకు తక్షణ AI ఆధారిత వ్యాధి నిర్ధారణ పొందండి",
    changeLanguage: "భాష మార్చండి",

    // Upload area
    dragDrop: "మీ మొక్క చిత్రాన్ని ఇక్కడ లాగి వదలండి",
    orClick: "లేదా బ్రౌజ్ చేయడానికి క్లిక్ చేయండి",
    supportedFormats: "మద్దతు: JPEG, PNG, WebP",
    changeImage: "చిత్రం మార్చండి",

    // Crops info
    supportedCrops: "మద్దతు ఉన్న పంటలు",
    diseases: "వ్యాధులు",

    // Buttons
    diagnoseBtn: "వ్యాధి నిర్ధారించు",
    diagnosing: "విశ్లేషిస్తోంది...",
    newScan: "కొత్త స్కాన్",
    downloadReport: "నివేదిక డౌన్‌లోడ్",

    // Results
    diagnosisResult: "నిర్ధారణ ఫలితం",
    detectedDisease: "గుర్తించిన వ్యాధి",
    confidence: "నిర్ధారణ స్థాయి",
    severity: "తీవ్రత",
    visualObservations: "AI పరిశీలనలు",
    symptoms: "లక్షణాలు",
    treatment: "చికిత్స",
    prevention: "నివారణ",
    organicTreatment: "సేంద్రీయ చికిత్స",
    topPredictions: "అగ్రశ్రేణి అంచనాలు",
    healthy: "ఆరోగ్యకరం",

    // Severity levels
    severityNone: "లేదు",
    severityLow: "తక్కువ",
    severityMedium: "మధ్యస్థం",
    severityHigh: "అధికం",
    severityCritical: "తీవ్రమైనది",

    // Tips
    tipsTitle: "మంచి ఫలితాల కోసం చిట్కాలు",
    tip1: "ప్రభావిత ఆకుల స్పష్టమైన, బాగా వెలుతురు ఉన్న ఫోటోలు తీయండి",
    tip2: "ఫోటోలో ఆరోగ్యకరమైన మరియు వ్యాధి ఉన్న ప్రాంతాలు రెండూ చేర్చండి",
    tip3: "మసకగా లేదా చీకటిగా ఉన్న చిత్రాలు నివారించండి",
    tip4: "ఒక చిత్రంలో ఒక ఆకు మంచి ఫలితాలు ఇస్తుంది",

    // Errors
    errorNoImage: "దయచేసి మొదట చిత్రాన్ని అప్‌లోడ్ చేయండి",
    errorUpload: "చిత్రాన్ని విశ్లేషించడం విఫలమైంది. మళ్ళీ ప్రయత్నించండి.",
    errorServer: "సర్వర్ లోపం. మీ కనెక్షన్ తనిఖీ చేయండి.",

    // Footer
    disclaimer: "క్రాప్‌డాక్ AI ఆధారిత మార్గదర్శకత్వం మాత్రమే అందిస్తుంది. కీలకమైన నిర్ణయాల కోసం వ్యవసాయ నిపుణుడిని సంప్రదించండి.",
    poweredBy: "Claude AI ద్వారా నడుస్తోంది",
  }
};

export const t = (lang, key) => {
  return translations[lang]?.[key] || translations['en']?.[key] || key;
};
