"use client";

import { useState } from "react";

export const translations = {
  en: {
    // Header
    zkVote: "ZK Vote",
    demoMode: "Demo Mode",
    elections: "Elections",
    admin: "Admin",
    registerCandidate: "Register as Candidate",

    // Landing Page
    hero: {
      title: "Anonymous, Gasless Voting",
      titleHighlight: "Using Zero-Knowledge Proofs",
      subtitle:
        "Vote privately without wallets, gas fees, or compromising your identity. Powered by Semaphore-style cryptographic protocols.",
      startVoting: "Start Voting",
      createElection: "Create Election (Admin)",
    },

    howItWorks: {
      title: "How It Works",
      subtitle: "Three simple steps to cast your anonymous vote",
      step1Title: "Generate Anonymous Identity",
      step1Desc:
        "Your identity is created locally on your device using cryptography. No personal data required.",
      step2Title: "Create Zero-Knowledge Proof",
      step2Desc:
        "Prove you're eligible to vote without revealing who you are. Math guarantees your privacy.",
      step3Title: "Vote Anonymously",
      step3Desc:
        "Your vote is submitted via a relayer. No gas fees, no wallet connection, complete privacy.",
    },

    whyPrivacy: {
      title: "Why Privacy-Preserving Voting Matters",
      feature1Title: "Complete Anonymity",
      feature1Desc:
        "Zero-knowledge proofs ensure nobody can link your vote to your identity.",
      feature2Title: "No Gas Fees",
      feature2Desc:
        "Organizational relayers handle transactions. You don't need crypto or a wallet.",
      feature3Title: "Cryptographic Security",
      feature3Desc:
        "Semaphore protocol prevents double-voting while preserving privacy.",
    },

    // Elections List
    electionsList: {
      title: "Elections",
      subtitle: "Browse active elections and cast your anonymous vote",
      all: "All",
      active: "Active",
      upcoming: "Upcoming",
      ended: "Ended",
      votingLive: "Voting Live",
      startDate: "Start Date",
      timeLeft: "Time Left",
      eligibleVoters: "Eligible Voters",
      votesCast: "Votes Cast",
      voteAnonymously: "Vote Anonymously",
      viewResults: "View Results",
      viewDetails: "View Details",
      noElections: "No elections found",
      remaining: "remaining",
    },

    // Election Details
    electionDetails: {
      electionInfo: "Election Information",
      votingPeriod: "Voting Period",
      timeRemaining: "Time Remaining",
      voteOnceNotice: "You can vote only once",
      voteOnceDesc:
        "Zero-knowledge cryptography ensures your vote is anonymous while preventing double-voting. Once you submit your vote, a nullifier is generated to block any future voting attempts while preserving your privacy.",
      candidates: "Candidates",
      proceedToVote: "Proceed to Vote Anonymously",
    },

    // Voting Flow
    voting: {
      generateIdentity: "Generate Identity",
      selectCandidate: "Select Candidate",
      generateProof: "Generate Proof",
      submitVote: "Submit Vote",

      identityTitle: "Generate Anonymous Identity",
      identityDesc:
        "Your anonymous identity is created locally using cryptographic secrets. This identity commitment will be used to prove you're eligible to vote without revealing who you are.",
      identityNeverLeaves: "Your identity never leaves this device",
      identityPoint1: "Generated using secure random values",
      identityPoint2: "Stored locally in your browser",
      identityPoint3: "Never transmitted to any server",
      identityPoint4: "Used only to create zero-knowledge proofs",

      candidateTitle: "Select Your Candidate",
      candidateDesc:
        "Choose the candidate you wish to vote for. Your selection will be encrypted and included in the zero-knowledge proof.",

      generating: "Generating Identity...",
      continueToProof: "Continue to Proof Generation",
    },

    // Footer
    footer: {
      documentation: "Documentation",
      learnZK: "Learn ZK Proofs",
      privacyProtected: "Your privacy is protected by cryptography",
      demoImplementation:
        "Demo implementation of Semaphore-style Zero-Knowledge voting system",
    },
  },

  hi: {
    // Header
    zkVote: "ZK वोट",
    demoMode: "डेमो मोड",
    elections: "चुनाव",
    admin: "प्रशासक",
    registerCandidate: "उम्मीदवार के रूप में पंजीकरण करें",

    // Landing Page
    hero: {
      title: "गुमनाम, गैस-मुक्त मतदान",
      titleHighlight: "जीरो-नॉलेज प्रूफ का उपयोग करते हुए",
      subtitle:
        "वॉलेट, गैस शुल्क, या अपनी पहचान से समझौता किए बिना निजी तौर पर मतदान करें। सेमाफोर-शैली क्रिप्टोग्राफिक प्रोटोकॉल द्वारा संचालित।",
      startVoting: "मतदान शुरू करें",
      createElection: "चुनाव बनाएं (प्रशासक)",
    },

    howItWorks: {
      title: "यह कैसे काम करता है",
      subtitle: "अपना गुमनाम मत डालने के लिए तीन सरल चरण",
      step1Title: "गुमनाम पहचान उत्पन्न करें",
      step1Desc:
        "आपकी पहचान क्रिप्टोग्राफी का उपयोग करके स्थानीय रूप से बनाई जाती है। कोई व्यक्तिगत डेटा आवश्यक नहीं।",
      step2Title: "जीरो-नॉलेज प्रूफ बनाएं",
      step2Desc:
        "साबित करें कि आप मतदान के योग्य हैं बिना यह बताए कि आप कौन हैं। गणित आपकी गोपनीयता की गारंटी देता है।",
      step3Title: "गुमनाम रूप से मतदान करें",
      step3Desc:
        "आपका मत एक रिलेयर के माध्यम से सबमिट किया जाता है। कोई गैस शुल्क नहीं, कोई वॉलेट कनेक्शन नहीं, पूर्ण गोपनीयता।",
    },

    whyPrivacy: {
      title: "गोपनीयता-संरक्षण मतदान क्यों मायने रखता है",
      feature1Title: "पूर्ण गुमनामी",
      feature1Desc:
        "जीरो-नॉलेज प्रूफ सुनिश्चित करते हैं कि कोई भी आपके मत को आपकी पहचान से नहीं जोड़ सकता।",
      feature2Title: "कोई गैस शुल्क नहीं",
      feature2Desc:
        "संगठनात्मक रिलेयर लेनदेन संभालते हैं। आपको क्रिप्टो या वॉलेट की आवश्यकता नहीं है।",
      feature3Title: "क्रिप्टोग्राफिक सुरक्षा",
      feature3Desc:
        "सेमाफोर प्रोटोकॉल गोपनीयता बनाए रखते हुए डबल-वोटिंग को रोकता है।",
    },

    // Elections List
    electionsList: {
      title: "चुनाव",
      subtitle: "सक्रिय चुनाव ब्राउज़ करें और अपना गुमनाम मत डालें",
      all: "सभी",
      active: "सक्रिय",
      upcoming: "आगामी",
      ended: "समाप्त",
      votingLive: "मतदान लाइव",
      startDate: "आरंभ तिथि",
      timeLeft: "समय शेष",
      eligibleVoters: "योग्य मतदाता",
      votesCast: "डाले गए मत",
      voteAnonymously: "गुमनाम रूप से मतदान करें",
      viewResults: "परिणाम देखें",
      viewDetails: "विवरण देखें",
      noElections: "कोई चुनाव नहीं मिला",
      remaining: "शेष",
    },

    // Election Details
    electionDetails: {
      electionInfo: "चुनाव जानकारी",
      votingPeriod: "मतदान अवधि",
      timeRemaining: "शेष समय",
      voteOnceNotice: "आप केवल एक बार मतदान कर सकते हैं",
      voteOnceDesc:
        "जीरो-नॉलेज क्रिप्टोग्राफी सुनिश्चित करती है कि आपका मत गुमनाम है जबकि डबल-वोटिंग को रोकता है। एक बार जब आप अपना मत जमा कर देते हैं, तो भविष्य में मतदान के प्रयासों को रोकने के लिए एक न्यूलीफायर उत्पन्न होता है जबकि आपकी गोपनीयता बनी रहती है।",
      candidates: "उम्मीदवार",
      proceedToVote: "गुमनाम रूप से मतदान करने के लिए आगे बढ़ें",
    },

    // Voting Flow
    voting: {
      generateIdentity: "पहचान उत्पन्न करें",
      selectCandidate: "उम्मीदवार चुनें",
      generateProof: "प्रूफ उत्पन्न करें",
      submitVote: "मत जमा करें",

      identityTitle: "गुमनाम पहचान उत्पन्न करें",
      identityDesc:
        "आपकी गुमनाम पहचान क्रिप्टोग्राफिक सीक्रेट का उपयोग करके स्थानीय रूप से बनाई जाती है। इस पहचान प्रतिबद्धता का उपयोग यह साबित करने के लिए किया जाएगा कि आप मतदान के योग्य हैं बिना यह बताए कि आप कौन हैं।",
      identityNeverLeaves: "आपकी पहचान इस डिवाइस को कभी नहीं छोड़ती",
      identityPoint1: "सुरक्षित यादृच्छिक मूल्यों का उपयोग करके उत्पन्न",
      identityPoint2: "आपके ब्राउज़र में स्थानीय रूप से संग्रहीत",
      identityPoint3: "कभी भी किसी सर्वर पर प्रसारित नहीं",
      identityPoint4: "केवल जीरो-नॉलेज प्रूफ बनाने के लिए उपयोग किया जाता है",

      candidateTitle: "अपना उम्मीदवार चुनें",
      candidateDesc:
        "उस उम्मीदवार को चुनें जिसे आप वोट देना चाहते हैं। आपका चयन एन्क्रिप्टेड किया जाएगा और जीरो-नॉलेज प्रूफ में शामिल किया जाएगा।",

      generating: "पहचान उत्पन्न कर रहा है...",
      continueToProof: "प्रूफ जनरेशन के लिए जारी रखें",
    },

    // Footer
    footer: {
      documentation: "प्रलेखन",
      learnZK: "ZK प्रूफ सीखें",
      privacyProtected: "आपकी गोपनीयता क्रिप्टोग्राफी द्वारा सुरक्षित है",
      demoImplementation: "सेमाफोर-शैली जीरो-नॉलेज वोटिंग सिस्टम का डेमो कार्यान्वयन",
    },
  },

  kn: {
    // Header
    zkVote: "ZK ಮತ",
    demoMode: "ಡೆಮೋ ಮೋಡ್",
    elections: "ಚುನಾವಣೆಗಳು",
    admin: "ನಿರ್ವಾಹಕ",
    registerCandidate: "ಅಭ್ಯರ್ಥಿಯಾಗಿ ನೋಂದಣಿ ಮಾಡಿ",

    // Landing Page
    hero: {
      title: "ಅನಾಮಧೇಯ, ಗ್ಯಾಸ್-ಮುಕ್ತ ಮತದಾನ",
      titleHighlight: "ಝೀರೋ-ನಾಲೆಡ್ಜ್ ಪ್ರೂಫ್‌ಗಳನ್ನು ಬಳಸುವುದು",
      subtitle:
        "ವಾಲೆಟ್‌ಗಳು, ಗ್ಯಾಸ್ ಶುಲ್ಕಗಳು ಅಥವಾ ನಿಮ್ಮ ಗುರುತನ್ನು ರಾಜಿ ಮಾಡಿಕೊಳ್ಳದೆ ಖಾಸಗಿಯಾಗಿ ಮತ ಚಲಾಯಿಸಿ. ಸೆಮಫೋರ್-ಶೈಲಿಯ ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಪ್ರೋಟೋಕಾಲ್‌ಗಳಿಂದ ನಡೆಸಲಾಗುತ್ತದೆ.",
      startVoting: "ಮತದಾನ ಪ್ರಾರಂಭಿಸಿ",
      createElection: "ಚುನಾವಣೆ ರಚಿಸಿ (ನಿರ್ವಾಹಕ)",
    },

    howItWorks: {
      title: "ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ",
      subtitle: "ನಿಮ್ಮ ಅನಾಮಧೇಯ ಮತವನ್ನು ಚಲಾಯಿಸಲು ಮೂರು ಸರಳ ಹಂತಗಳು",
      step1Title: "ಅನಾಮಧೇಯ ಗುರುತನ್ನು ರಚಿಸಿ",
      step1Desc:
        "ನಿಮ್ಮ ಗುರುತನ್ನು ಕ್ರಿಪ್ಟೋಗ್ರಫಿ ಬಳಸಿ ಸ್ಥಳೀಯವಾಗಿ ರಚಿಸಲಾಗಿದೆ. ಯಾವುದೇ ವೈಯಕ್ತಿಕ ಡೇಟಾ ಅಗತ್ಯವಿಲ್ಲ.",
      step2Title: "ಝೀರೋ-ನಾಲೆಡ್ಜ್ ಪ್ರೂಫ್ ರಚಿಸಿ",
      step2Desc:
        "ನೀವು ಯಾರೆಂದು ಬಹಿರಂಗಪಡಿಸದೆ ಮತ ಚಲಾಯಿಸಲು ಅರ್ಹರಾಗಿದ್ದೀರಿ ಎಂದು ಸಾಬೀತುಪಡಿಸಿ. ಗಣಿತವು ನಿಮ್ಮ ಗೌಪ್ಯತೆಯನ್ನು ಖಾತರಿಪಡಿಸುತ್ತದೆ.",
      step3Title: "ಅನಾಮಧೇಯವಾಗಿ ಮತ ಚಲಾಯಿಸಿ",
      step3Desc:
        "ನಿಮ್ಮ ಮತವನ್ನು ರಿಲೇಯರ್ ಮೂಲಕ ಸಲ್ಲಿಸಲಾಗುತ್ತದೆ. ಯಾವುದೇ ಗ್ಯಾಸ್ ಶುಲ್ಕಗಳಿಲ್ಲ, ವಾಲೆಟ್ ಸಂಪರ್ಕವಿಲ್ಲ, ಸಂಪೂರ್ಣ ಗೌಪ್ಯತೆ.",
    },

    whyPrivacy: {
      title: "ಗೌಪ್ಯತೆ-ಸಂರಕ್ಷಿಸುವ ಮತದಾನ ಏಕೆ ಮುಖ್ಯ",
      feature1Title: "ಸಂಪೂರ್ಣ ಅನಾಮಧೇಯತೆ",
      feature1Desc:
        "ಝೀರೋ-ನಾಲೆಡ್ಜ್ ಪ್ರೂಫ್‌ಗಳು ನಿಮ್ಮ ಮತವನ್ನು ನಿಮ್ಮ ಗುರುತಿಗೆ ಲಿಂಕ್ ಮಾಡಲು ಯಾರಿಗೂ ಸಾಧ್ಯವಿಲ್ಲ ಎಂದು ಖಚಿತಪಡಿಸುತ್ತದೆ.",
      feature2Title: "ಯಾವುದೇ ಗ್ಯಾಸ್ ಶುಲ್ಕಗಳಿಲ್ಲ",
      feature2Desc:
        "ಸಾಂಸ್ಥಿಕ ರಿಲೇಯರ್‌ಗಳು ವಹಿವಾಟುಗಳನ್ನು ನಿರ್ವಹಿಸುತ್ತಾರೆ. ನಿಮಗೆ ಕ್ರಿಪ್ಟೋ ಅಥವಾ ವಾಲೆಟ್ ಅಗತ್ಯವಿಲ್ಲ.",
      feature3Title: "ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ಸುರಕ್ಷತೆ",
      feature3Desc: "ಸೆಮಫೋರ್ ಪ್ರೋಟೋಕಾಲ್ ಗೌಪ್ಯತೆಯನ್ನು ಸಂರಕ್ಷಿಸುವಾಗ ಡಬಲ್-ವೋಟಿಂಗ್ ಅನ್ನು ತಡೆಯುತ್ತದೆ.",
    },

    // Elections List
    electionsList: {
      title: "ಚುನಾವಣೆಗಳು",
      subtitle: "ಸಕ್ರಿಯ ಚುನಾವಣೆಗಳನ್ನು ಬ್ರೌಸ್ ಮಾಡಿ ಮತ್ತು ನಿಮ್ಮ ಅನಾಮಧೇಯ ಮತವನ್ನು ಚಲಾಯಿಸಿ",
      all: "ಎಲ್ಲಾ",
      active: "ಸಕ್ರಿಯ",
      upcoming: "ಮುಂಬರುವ",
      ended: "ಮುಗಿದಿದೆ",
      votingLive: "ಮತದಾನ ಲೈವ್",
      startDate: "ಪ್ರಾರಂಭ ದಿನಾಂಕ",
      timeLeft: "ಸಮಯ ಉಳಿದಿದೆ",
      eligibleVoters: "ಅರ್ಹ ಮತದಾರರು",
      votesCast: "ಚಲಾಯಿಸಿದ ಮತಗಳು",
      voteAnonymously: "ಅನಾಮಧೇಯವಾಗಿ ಮತ ಚಲಾಯಿಸಿ",
      viewResults: "ಫಲಿತಾಂಶಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
      viewDetails: "ವಿವರಗಳನ್ನು ವೀಕ್ಷಿಸಿ",
      noElections: "ಯಾವುದೇ ಚುನಾವಣೆಗಳು ಕಂಡುಬಂದಿಲ್ಲ",
      remaining: "ಉಳಿದಿದೆ",
    },

    // Election Details
    electionDetails: {
      electionInfo: "ಚುನಾವಣೆ ಮಾಹಿತಿ",
      votingPeriod: "ಮತದಾನ ಅವಧಿ",
      timeRemaining: "ಉಳಿದ ಸಮಯ",
      voteOnceNotice: "ನೀವು ಕೇವಲ ಒಮ್ಮೆ ಮತ ಚಲಾಯಿಸಬಹುದು",
      voteOnceDesc:
        "ಝೀರೋ-ನಾಲೆಡ್ಜ್ ಕ್ರಿಪ್ಟೋಗ್ರಫಿ ನಿಮ್ಮ ಮತವು ಅನಾಮಧೇಯವಾಗಿದೆ ಎಂದು ಖಚಿತಪಡಿಸುತ್ತದೆ ಮತ್ತು ಡಬಲ್-ವೋಟಿಂಗ್ ಅನ್ನು ತಡೆಯುತ್ತದೆ. ಒಮ್ಮೆ ನೀವು ನಿಮ್ಮ ಮತವನ್ನು ಸಲ್ಲಿಸಿದರೆ, ನಿಮ್ಮ ಗೌಪ್ಯತೆಯನ್ನು ಸಂರಕ್ಷಿಸುವಾಗ ಭವಿಷ್ಯದ ಮತದಾನ ಪ್ರಯತ್ನಗಳನ್ನು ನಿರ್ಬಂಧಿಸಲು ನಲಿಫೈಯರ್ ಅನ್ನು ರಚಿಸಲಾಗುತ್ತದೆ.",
      candidates: "ಅಭ್ಯರ್ಥಿಗಳು",
      proceedToVote: "ಅನಾಮಧೇಯವಾಗಿ ಮತ ಚಲಾಯಿಸಲು ಮುಂದುವರಿಯಿರಿ",
    },

    // Voting Flow
    voting: {
      generateIdentity: "ಗುರುತನ್ನು ರಚಿಸಿ",
      selectCandidate: "ಅಭ್ಯರ್ಥಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      generateProof: "ಪ್ರೂಫ್ ರಚಿಸಿ",
      submitVote: "ಮತವನ್ನು ಸಲ್ಲಿಸಿ",

      identityTitle: "ಅನಾಮಧೇಯ ಗುರುತನ್ನು ರಚಿಸಿ",
      identityDesc:
        "ನಿಮ್ಮ ಅನಾಮಧೇಯ ಗುರುತನ್ನು ಕ್ರಿಪ್ಟೋಗ್ರಾಫಿಕ್ ರಹಸ್ಯಗಳನ್ನು ಬಳಸಿ ಸ್ಥಳೀಯವಾಗಿ ರಚಿಸಲಾಗಿದೆ. ಈ ಗುರುತು ಬದ್ಧತೆಯನ್ನು ನೀವು ಯಾರೆಂದು ಬಹಿರಂಗಪಡಿಸದೆ ಮತ ಚಲಾಯಿಸಲು ಅರ್ಹರಾಗಿದ್ದೀರಿ ಎಂದು ಸಾಬೀತುಪಡಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ.",
      identityNeverLeaves: "ನಿಮ್ಮ ಗುರುತು ಈ ಸಾಧನವನ್ನು ಎಂದಿಗೂ ಬಿಡುವುದಿಲ್ಲ",
      identityPoint1: "ಸುರಕ್ಷಿತ ಯಾದೃಚ್ಛಿಕ ಮೌಲ್ಯಗಳನ್ನು ಬಳಸಿ ರಚಿಸಲಾಗಿದೆ",
      identityPoint2: "ನಿಮ್ಮ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಸ್ಥಳೀಯವಾಗಿ ಸಂಗ್ರಹಿಸಲಾಗಿದೆ",
      identityPoint3: "ಯಾವುದೇ ಸರ್ವರ್‌ಗೆ ಎಂದಿಗೂ ರವಾನಿಸಲಾಗುವುದಿಲ್ಲ",
      identityPoint4: "ಕೇವಲ ಝೀರೋ-ನಾಲೆಡ್ಜ್ ಪ್ರೂಫ್‌ಗಳನ್ನು ರಚಿಸಲು ಬಳಸಲಾಗುತ್ತದೆ",

      candidateTitle: "ನಿಮ್ಮ ಅಭ್ಯರ್ಥಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ",
      candidateDesc:
        "ನೀವು ಮತ ಚಲಾಯಿಸಲು ಬಯಸುವ ಅಭ್ಯರ್ಥಿಯನ್ನು ಆಯ್ಕೆಮಾಡಿ. ನಿಮ್ಮ ಆಯ್ಕೆಯನ್ನು ಎನ್‌ಕ್ರಿಪ್ಟ್ ಮಾಡಲಾಗುತ್ತದೆ ಮತ್ತು ಝೀರೋ-ನಾಲೆಡ್ಜ್ ಪ್ರೂಫ್‌ನಲ್ಲಿ ಸೇರಿಸಲಾಗುತ್ತದೆ.",

      generating: "ಗುರುತನ್ನು ರಚಿಸಲಾಗುತ್ತಿದೆ...",
      continueToProof: "ಪ್ರೂಫ್ ಜನರೇಶನ್‌ಗೆ ಮುಂದುವರಿಯಿರಿ",
    },

    // Footer
    footer: {
      documentation: "ದಸ್ತಾವೇಜನ್ನು",
      learnZK: "ZK ಪ್ರೂಫ್‌ಗಳನ್ನು ಕಲಿಯಿರಿ",
      privacyProtected: "ನಿಮ್ಮ ಗೌಪ್ಯತೆಯನ್ನು ಕ್ರಿಪ್ಟೋಗ್ರಫಿಯಿಂದ ರಕ್ಷಿಸಲಾಗಿದೆ",
      demoImplementation: "ಸೆಮಫೋರ್-ಶೈಲಿಯ ಝೀರೋ-ನಾಲೆಡ್ಜ್ ಮತದಾನ ವ್ಯವಸ್ಥೆಯ ಡೆಮೋ ಅನುಷ್ಠಾನ",
    },
  },
};

export function useTranslation() {
  const [lang, setLang] = useState(() => {
    if (typeof window !== "undefined") {
      return localStorage.getItem("language") || "en";
    }
    return "en";
  });

  const t = translations[lang] || translations.en;

  const changeLang = (newLang) => {
    setLang(newLang);
    if (typeof window !== "undefined") {
      localStorage.setItem("language", newLang);
    }
  };

  return { t, lang, changeLang };
}
