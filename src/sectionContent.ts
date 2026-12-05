export type AppLanguage =
  | 'English'
  | 'Hindi'
  | 'Telugu'
  | 'Tamil'
  | 'Kannada'
  | 'Bengali'
  | 'Malayalam'
  | 'Urdu'
  | 'Marathi'
  | 'Gujarati'
  | 'Punjabi';

export interface DiseaseItem {
  id: number;
  name: string;
  image: string;
  description: string;
  symptoms: string;
  treatment: string;
}

export interface CommunityPostSeed {
  id: number;
  author: string;
  question: string;
  image?: string;
  likes: number;
  comments: string[];
}

interface SectionCopy {
  howItWorks: {
    badge: string;
    title: string;
    subtitle: string;
    stepLabel: string;
    steps: string[];
  };
  diseaseLibrary: {
    badge: string;
    title: string;
    subtitle: string;
    searchPlaceholder: string;
    descriptionLabel: string;
    symptomsLabel: string;
    treatmentLabel: string;
    noResults: string;
  };
  community: {
    badge: string;
    title: string;
    subtitle: string;
    namePlaceholder: string;
    shareImage: string;
    postPlaceholder: string;
    postButton: string;
    postedBy: string;
    like: string;
    comments: string;
    addComment: string;
    commentButton: string;
    anonymousName: string;
    samplePosts: CommunityPostSeed[];
  };
}

const EN_SAMPLE_POSTS: CommunityPostSeed[] = [
  {
    id: 1,
    author: 'Ravi K.',
    question: 'My tomato leaves are curling with yellow spots after rain. Any quick remedy?',
    image: 'https://placehold.co/600x360/fef2f2/991b1b?text=Tomato+Leaf+Issue',
    likes: 12,
    comments: ['Check for early blight and avoid overhead watering.', 'Use mulch and remove affected lower leaves.']
  },
  {
    id: 2,
    author: 'Sana P.',
    question: 'Has anyone used drone spraying for paddy fields? Looking for safe dosage practices.',
    image: 'https://placehold.co/600x360/ecfeff/155e75?text=Drone+Spraying+Discussion',
    likes: 21,
    comments: ['Yes, calibrate nozzle and keep buffer zones.', 'Follow label dosage and avoid windy hours.']
  }
];

const EN_DISEASES: DiseaseItem[] = [
  {
    id: 1,
    name: 'Powdery Mildew',
    image: 'https://placehold.co/640x400/eef7f1/1d4d32?text=Powdery+Mildew',
    description: 'A common fungal disease that creates white powder-like patches on leaves.',
    symptoms: 'White dusty spots, curling leaves, slow growth.',
    treatment: 'Remove infected leaves, improve airflow, apply sulfur or neem-based fungicide.'
  },
  {
    id: 2,
    name: 'Leaf Spot',
    image: 'https://placehold.co/640x400/fef6e7/7a4b00?text=Leaf+Spot',
    description: 'Bacterial or fungal infection causing circular brown or black spots.',
    symptoms: 'Dark lesions with yellow halo, premature leaf drop.',
    treatment: 'Avoid overhead watering, prune affected areas, use copper fungicide if needed.'
  },
  {
    id: 3,
    name: 'Early Blight',
    image: 'https://placehold.co/640x400/fcf1f2/7f1d1d?text=Early+Blight',
    description: 'Tomato and potato disease caused by Alternaria fungi.',
    symptoms: 'Brown concentric rings on lower leaves, yellowing, stem lesions.',
    treatment: 'Crop rotation, mulch base, remove debris, spray recommended fungicide.'
  },
  {
    id: 4,
    name: 'Bacterial Wilt',
    image: 'https://placehold.co/640x400/edf4ff/1e3a8a?text=Bacterial+Wilt',
    description: 'A soil-borne bacterial disease leading to rapid wilting of plants.',
    symptoms: 'Sudden drooping despite moisture, stem discoloration, plant collapse.',
    treatment: 'Remove infected plants, solarize soil, use resistant varieties.'
  },
  {
    id: 5,
    name: 'Rust Disease',
    image: 'https://placehold.co/640x400/fff5ec/7c2d12?text=Rust+Disease',
    description: 'Fungal disease causing rust-colored pustules on leaves and stems.',
    symptoms: 'Orange/brown raised spots, weak growth, leaf drying.',
    treatment: 'Destroy infected leaves, maintain spacing, apply preventive fungicide.'
  },
  {
    id: 6,
    name: 'Downy Mildew',
    image: 'https://placehold.co/640x400/eef2ff/312e81?text=Downy+Mildew',
    description: 'Moisture-driven disease that forms fuzzy growth under leaves.',
    symptoms: 'Yellow patches on top surface, gray-purple growth underside.',
    treatment: 'Water early morning, reduce humidity, use targeted anti-mildew spray.'
  }
];

const HI_DISEASES: DiseaseItem[] = [
  {
    id: 1,
    name: 'पाउडरी मिल्ड्यू',
    image: 'https://placehold.co/640x400/eef7f1/1d4d32?text=Powdery+Mildew',
    description: 'एक सामान्य फफूंद रोग जो पत्तियों पर सफेद पाउडर जैसे धब्बे बनाता है।',
    symptoms: 'सफेद पाउडरनुमा धब्बे, मुड़ी हुई पत्तियाँ, धीमी वृद्धि।',
    treatment: 'संक्रमित पत्तियाँ हटाएँ, हवा का प्रवाह बढ़ाएँ, सल्फर या नीम आधारित फफूंदनाशक का उपयोग करें।'
  },
  {
    id: 2,
    name: 'लीफ स्पॉट',
    image: 'https://placehold.co/640x400/fef6e7/7a4b00?text=Leaf+Spot',
    description: 'बैक्टीरिया या फफूंद संक्रमण जो गोल भूरे या काले धब्बे बनाता है।',
    symptoms: 'पीले घेरे वाले गहरे धब्बे, पत्तियों का समय से पहले झड़ना।',
    treatment: 'ऊपर से पानी देने से बचें, संक्रमित हिस्से छाँटें, आवश्यकता होने पर कॉपर फफूंदनाशक का उपयोग करें।'
  },
  {
    id: 3,
    name: 'अर्ली ब्लाइट',
    image: 'https://placehold.co/640x400/fcf1f2/7f1d1d?text=Early+Blight',
    description: 'टमाटर और आलू में होने वाला रोग, जो Alternaria फफूंद से होता है।',
    symptoms: 'निचली पत्तियों पर गोल छल्लेदार भूरे धब्बे, पीलापन, तने पर घाव।',
    treatment: 'फसल चक्र अपनाएँ, मल्च लगाएँ, संक्रमित अवशेष हटाएँ, अनुशंसित फफूंदनाशक स्प्रे करें।'
  },
  {
    id: 4,
    name: 'बैक्टीरियल विल्ट',
    image: 'https://placehold.co/640x400/edf4ff/1e3a8a?text=Bacterial+Wilt',
    description: 'मिट्टी से फैलने वाला जीवाणु रोग जो पौधों को तेजी से मुरझा देता है।',
    symptoms: 'नमी होने पर भी अचानक झुकना, तने का रंग बदलना, पौधा गिर जाना।',
    treatment: 'संक्रमित पौधे हटाएँ, मिट्टी सोलराइज करें, प्रतिरोधी किस्में लगाएँ।'
  },
  {
    id: 5,
    name: 'रस्ट रोग',
    image: 'https://placehold.co/640x400/fff5ec/7c2d12?text=Rust+Disease',
    description: 'फफूंद रोग जो पत्तियों और तनों पर जंग जैसे उभरे धब्बे बनाता है।',
    symptoms: 'नारंगी/भूरे उभरे धब्बे, कमजोर वृद्धि, पत्तियाँ सूखना।',
    treatment: 'संक्रमित पत्तियाँ नष्ट करें, उचित दूरी रखें, निवारक फफूंदनाशक का उपयोग करें।'
  },
  {
    id: 6,
    name: 'डाउनी मिल्ड्यू',
    image: 'https://placehold.co/640x400/eef2ff/312e81?text=Downy+Mildew',
    description: 'नमी के कारण होने वाला रोग, जिसमें पत्तियों के नीचे फफूंद जैसी वृद्धि दिखती है।',
    symptoms: 'ऊपरी सतह पर पीले धब्बे, नीचे धूसर-बैंगनी परत।',
    treatment: 'सुबह सिंचाई करें, नमी कम रखें, उपयुक्त एंटी-मिल्ड्यू स्प्रे करें।'
  }
];

const TE_DISEASES: DiseaseItem[] = [
  {
    id: 1,
    name: 'పౌడరీ మిల్డ్యూ',
    image: 'https://placehold.co/640x400/eef7f1/1d4d32?text=Powdery+Mildew',
    description: 'ఆకులపై తెల్లటి పొడి మచ్చలు కలిగించే సాధారణ శిలీంధ్ర వ్యాధి.',
    symptoms: 'తెల్లటి పొడి మచ్చలు, ఆకులు ముడుచుకోవడం, పెరుగుదల మందగడం.',
    treatment: 'బాధిత ఆకులు తొలగించండి, గాలి ప్రసరణ మెరుగుపరచండి, సల్ఫర్ లేదా నీమ్ ఆధారిత ఫంగిసైడ్ వాడండి.'
  },
  {
    id: 2,
    name: 'లీఫ్ స్పాట్',
    image: 'https://placehold.co/640x400/fef6e7/7a4b00?text=Leaf+Spot',
    description: 'వలయాకార గోధుమ/నలుపు మచ్చలు కలిగించే బాక్టీరియా లేదా శిలీంధ్ర సంక్రమణ.',
    symptoms: 'పసుపు అంచుతో గాఢ మచ్చలు, ఆకులు ముందుగానే రాలిపోవడం.',
    treatment: 'పై నుంచి నీరు పోయడం తగ్గించండి, బాధిత భాగాలు తొలగించండి, అవసరమైతే కాపర్ ఫంగిసైడ్ వాడండి.'
  },
  {
    id: 3,
    name: 'ఎర్లీ బ్లైట్',
    image: 'https://placehold.co/640x400/fcf1f2/7f1d1d?text=Early+Blight',
    description: 'టమోటా, బంగాళాదుంపల్లో కనిపించే Alternaria శిలీంధ్ర వ్యాధి.',
    symptoms: 'కింద ఆకులపై వలయాకార గోధుమ మచ్చలు, పసుపుదనం, కాండంపై గాయాలు.',
    treatment: 'పంటల మార్పిడి చేయండి, మల్చ్ వేయండి, అవశేషాలు తొలగించండి, సూచించిన ఫంగిసైడ్ స్ప్రే చేయండి.'
  },
  {
    id: 4,
    name: 'బ్యాక్టీరియల్ విల్ట్',
    image: 'https://placehold.co/640x400/edf4ff/1e3a8a?text=Bacterial+Wilt',
    description: 'మట్టిద్వారా వ్యాపించే బాక్టీరియా వ్యాధి; మొక్కలు వేగంగా వాడిపోతాయి.',
    symptoms: 'తేమ ఉన్నా ఆకస్మికంగా వాడిపోవడం, కాండం రంగు మారడం, మొక్క కూలిపోవడం.',
    treatment: 'బాధిత మొక్కలు తొలగించండి, మట్టిని సోలరైజ్ చేయండి, నిరోధక రకాలు నాటండి.'
  },
  {
    id: 5,
    name: 'రస్ట్ వ్యాధి',
    image: 'https://placehold.co/640x400/fff5ec/7c2d12?text=Rust+Disease',
    description: 'ఆకులు, కాండాలపై తుప్పు రంగు పొంగిన మచ్చలు కలిగించే శిలీంధ్ర వ్యాధి.',
    symptoms: 'నారింజ/గోధుమ ఎత్తైన మచ్చలు, పెరుగుదల బలహీనత, ఆకులు ఎండిపోవడం.',
    treatment: 'బాధిత ఆకులు నాశనం చేయండి, సరైన దూరం ఉంచండి, నివారణ ఫంగిసైడ్ వాడండి.'
  },
  {
    id: 6,
    name: 'డౌనీ మిల్డ్యూ',
    image: 'https://placehold.co/640x400/eef2ff/312e81?text=Downy+Mildew',
    description: 'తేమతో పెరుగే వ్యాధి; ఆకుల క్రింద మసక పెరుగుదల కనిపిస్తుంది.',
    symptoms: 'పై భాగంలో పసుపు మచ్చలు, క్రింద బూడిద/ఊదా పెరుగుదల.',
    treatment: 'ఉదయం నీరు పెట్టండి, తేమ తగ్గించండి, లక్ష్యిత యాంటీ-మిల్డ్యూ స్ప్రే వాడండి.'
  }
];

const COPY: Record<AppLanguage, SectionCopy> = {
  English: {
    howItWorks: {
      badge: 'How it Works',
      title: 'Simple AI workflow for fast diagnosis',
      subtitle: 'Follow these five steps to detect diseases quickly and get practical treatment guidance.',
      stepLabel: 'Step',
      steps: [
        'Upload or Capture Plant Leaf Image',
        'AI Model Analyzes the Image (MobileNetV2)',
        'Disease Prediction Displayed',
        'Treatment & Prevention Suggestions',
        'Option to Listen to Report (English, Hindi, Telugu)'
      ]
    },
    diseaseLibrary: {
      badge: 'Disease Library',
      title: 'Explore common plant diseases',
      subtitle: 'Search symptoms and browse disease cards with quick treatment guidance.',
      searchPlaceholder: 'Search by disease name, symptoms, or treatment',
      descriptionLabel: 'Description',
      symptomsLabel: 'Symptoms',
      treatmentLabel: 'Treatment',
      noResults: 'No disease cards matched your search.'
    },
    community: {
      badge: 'Community',
      title: 'Ask growers, share images, and discuss solutions',
      subtitle: 'Post your plant issues, add a photo, and collaborate with other farmers and gardeners.',
      namePlaceholder: 'Your name (optional)',
      shareImage: 'Share plant image',
      postPlaceholder: 'Post your question to the community...',
      postButton: 'Post Question',
      postedBy: 'Posted by',
      like: 'Like',
      comments: 'Comments',
      addComment: 'Add a comment',
      commentButton: 'Comment',
      anonymousName: 'Anonymous Grower',
      samplePosts: EN_SAMPLE_POSTS
    }
  },
  Hindi: {
    howItWorks: {
      badge: 'यह कैसे काम करता है',
      title: 'तेज़ रोग पहचान के लिए सरल AI वर्कफ़्लो',
      subtitle: 'रोग जल्दी पहचानने और उपचार सुझाव पाने के लिए इन 5 चरणों का पालन करें।',
      stepLabel: 'चरण',
      steps: [
        'पौधे की पत्ती की फोटो अपलोड करें या कैमरे से लें',
        'AI मॉडल इमेज का विश्लेषण करता है (MobileNetV2)',
        'रोग का अनुमान दिखाया जाता है',
        'उपचार और रोकथाम सुझाव मिलते हैं',
        'रिपोर्ट सुनने का विकल्प (English, Hindi, Telugu)'
      ]
    },
    diseaseLibrary: {
      badge: 'रोग पुस्तकालय',
      title: 'सामान्य पौध रोगों को देखें',
      subtitle: 'लक्षण खोजें और तेज़ उपचार मार्गदर्शन के साथ रोग कार्ड देखें।',
      searchPlaceholder: 'रोग नाम, लक्षण या उपचार से खोजें',
      descriptionLabel: 'विवरण',
      symptomsLabel: 'लक्षण',
      treatmentLabel: 'उपचार',
      noResults: 'आपकी खोज से कोई रोग कार्ड नहीं मिला।'
    },
    community: {
      badge: 'समुदाय',
      title: 'किसानों से पूछें, फोटो साझा करें और समाधान पर चर्चा करें',
      subtitle: 'अपनी पौध समस्या पोस्ट करें, फोटो जोड़ें और अन्य लोगों के साथ सहयोग करें।',
      namePlaceholder: 'आपका नाम (वैकल्पिक)',
      shareImage: 'पौधे की फोटो साझा करें',
      postPlaceholder: 'समुदाय के लिए अपना प्रश्न लिखें...',
      postButton: 'प्रश्न पोस्ट करें',
      postedBy: 'पोस्ट किया',
      like: 'पसंद',
      comments: 'टिप्पणियाँ',
      addComment: 'टिप्पणी जोड़ें',
      commentButton: 'टिप्पणी',
      anonymousName: 'अनाम किसान',
      samplePosts: [
        {
          id: 1,
          author: 'रवि के.',
          question: 'बारिश के बाद टमाटर की पत्तियाँ मुड़ रही हैं और पीले धब्बे हैं। कोई तुरंत उपाय?',
          image: 'https://placehold.co/600x360/fef2f2/991b1b?text=Tomato+Leaf+Issue',
          likes: 12,
          comments: ['अर्ली ब्लाइट की जाँच करें और ऊपर से पानी न दें।', 'मल्च करें और प्रभावित पत्तियाँ हटाएँ।']
        },
        {
          id: 2,
          author: 'सना पी.',
          question: 'क्या किसी ने धान में ड्रोन स्प्रे किया है? सुरक्षित डोज़ प्रैक्टिस जाननी है।',
          image: 'https://placehold.co/600x360/ecfeff/155e75?text=Drone+Spraying+Discussion',
          likes: 21,
          comments: ['हाँ, नोज़ल कैलिब्रेट करें और बफर ज़ोन रखें।', 'लेबल डोज़ का पालन करें और तेज़ हवा में स्प्रे न करें।']
        }
      ]
    }
  },
  Telugu: {
    howItWorks: {
      badge: 'ఇది ఎలా పనిచేస్తుంది',
      title: 'త్వరిత నిర్ధారణ కోసం సరళమైన AI వర్క్‌ఫ్లో',
      subtitle: 'వ్యాధిని త్వరగా గుర్తించి చికిత్స సూచనలు పొందడానికి ఈ 5 దశలను అనుసరించండి.',
      stepLabel: 'దశ',
      steps: [
        'ఆకు చిత్రాన్ని అప్‌లోడ్ చేయండి లేదా కెమెరాతో తీయండి',
        'AI మోడల్ చిత్రాన్ని విశ్లేషిస్తుంది (MobileNetV2)',
        'వ్యాధి అంచనా చూపించబడుతుంది',
        'చికిత్స మరియు నివారణ సూచనలు చూపబడతాయి',
        'రిపోర్ట్ వినే ఎంపిక (English, Hindi, Telugu)'
      ]
    },
    diseaseLibrary: {
      badge: 'వ్యాధి లైబ్రరీ',
      title: 'సాధారణ మొక్కల వ్యాధులను చూడండి',
      subtitle: 'లక్షణాల ద్వారా శోధించి చికిత్స మార్గదర్శకంతో కార్డులను చూడండి.',
      searchPlaceholder: 'వ్యాధి పేరు, లక్షణాలు లేదా చికిత్స ద్వారా వెతకండి',
      descriptionLabel: 'వివరణ',
      symptomsLabel: 'లక్షణాలు',
      treatmentLabel: 'చికిత్స',
      noResults: 'మీ శోధనకు సరిపోలిన వ్యాధి కార్డులు లేవు.'
    },
    community: {
      badge: 'కమ్యూనిటీ',
      title: 'రైతులను అడగండి, చిత్రాలు పంచుకోండి, పరిష్కారాలు చర్చించండి',
      subtitle: 'మీ సమస్యను పోస్ట్ చేసి, ఫోటో జోడించి, ఇతరులతో చర్చించండి.',
      namePlaceholder: 'మీ పేరు (ఐచ్చికం)',
      shareImage: 'మొక్క చిత్రం పంచుకోండి',
      postPlaceholder: 'కమ్యూనిటీకి మీ ప్రశ్నను పోస్ట్ చేయండి...',
      postButton: 'ప్రశ్న పోస్ట్ చేయండి',
      postedBy: 'పోస్ట్ చేసిన వారు',
      like: 'లైక్',
      comments: 'కామెంట్లు',
      addComment: 'కామెంట్ జోడించండి',
      commentButton: 'కామెంట్',
      anonymousName: 'అనామక రైతు',
      samplePosts: [
        {
          id: 1,
          author: 'రవి కె.',
          question: 'వాన తర్వాత టమోటా ఆకులు ముడుస్తున్నాయి, పసుపు మచ్చలు ఉన్నాయి. త్వరిత పరిష్కారం ఏదైనా?',
          image: 'https://placehold.co/600x360/fef2f2/991b1b?text=Tomato+Leaf+Issue',
          likes: 12,
          comments: ['ఎర్లీ బ్లైట్ కోసం పరీక్షించండి, పై నుంచి నీరు పోయొద్దు.', 'మల్చ్ వేసి ప్రభావిత ఆకులు తీసేయండి.']
        },
        {
          id: 2,
          author: 'సనా పి.',
          question: 'పaddyలో డ్రోన్ స్ప్రే వాడారా? సురక్షిత మోతాదు పద్ధతులు కావాలి.',
          image: 'https://placehold.co/600x360/ecfeff/155e75?text=Drone+Spraying+Discussion',
          likes: 21,
          comments: ['అవును, నాజిల్ క్యాలిబ్రేట్ చేసి బఫర్ జోన్ ఉంచండి.', 'లేబుల్ డోస్ పాటించి గాలి ఎక్కువగా ఉన్నప్పుడు స్ప్రే చేయొద్దు.']
        }
      ]
    }
  },
  Tamil: {
    ...({} as SectionCopy),
    howItWorks: {
      badge: 'இது எப்படி செயல்படுகிறது',
      title: 'வேகமான கண்டறிதலுக்கான எளிய AI நடைமுறை',
      subtitle: 'நோயை விரைவாக கண்டறிந்து சிகிச்சை ஆலோசனை பெற 5 படிகளை பின்பற்றவும்.',
      stepLabel: 'படி',
      steps: [
        'இலைப் படத்தை பதிவேற்றவும் அல்லது படம் எடுக்கவும்',
        'AI மாடல் படத்தை பகுப்பாய்வு செய்கிறது (MobileNetV2)',
        'நோய் கணிப்பு காட்டப்படும்',
        'சிகிச்சை மற்றும் தடுப்பு ஆலோசனைகள்',
        'அறிக்கையை கேட்கும் விருப்பம் (English, Hindi, Telugu)'
      ]
    },
    diseaseLibrary: {
      badge: 'நோய் நூலகம்',
      title: 'பொதுவான தாவர நோய்களை அறியுங்கள்',
      subtitle: 'அறிகுறிகளால் தேடி, சிகிச்சை வழிகாட்டுதலுடன் கார்டுகளைப் பாருங்கள்.',
      searchPlaceholder: 'நோய் பெயர், அறிகுறி அல்லது சிகிச்சையால் தேடுங்கள்',
      descriptionLabel: 'விளக்கம்',
      symptomsLabel: 'அறிகுறிகள்',
      treatmentLabel: 'சிகிச்சை',
      noResults: 'உங்கள் தேடலுக்கு பொருந்தும் நோய் கார்டுகள் இல்லை.'
    },
    community: {
      badge: 'சமூகம்',
      title: 'விவசாயிகளிடம் கேளுங்கள், படங்களை பகிருங்கள், தீர்வுகளைப் பேசுங்கள்',
      subtitle: 'உங்கள் பிரச்சனையை பதிவு செய்து, புகைப்படம் இணைத்து, மற்றவர்களுடன் ஒத்துழையுங்கள்.',
      namePlaceholder: 'உங்கள் பெயர் (விருப்பம்)',
      shareImage: 'தாவர படம் பகிரவும்',
      postPlaceholder: 'சமூகத்தில் உங்கள் கேள்வியை பதிவு செய்யவும்...',
      postButton: 'கேள்வி பதிவு செய்',
      postedBy: 'பதிவு செய்தவர்',
      like: 'விருப்பு',
      comments: 'கருத்துகள்',
      addComment: 'கருத்தைச் சேர்க்கவும்',
      commentButton: 'கருத்து',
      anonymousName: 'அடையாளமற்ற விவசாயி',
      samplePosts: EN_SAMPLE_POSTS
    }
  },
  Kannada: {
    ...({} as SectionCopy),
    howItWorks: {
      badge: 'ಇದು ಹೇಗೆ ಕೆಲಸ ಮಾಡುತ್ತದೆ',
      title: 'ವೇಗವಾದ ಪತ್ತೆಗೆ ಸರಳ AI ಕಾರ್ಯಪದ್ಧತಿ',
      subtitle: 'ರೋಗವನ್ನು ತ್ವರಿತವಾಗಿ ಗುರುತಿಸಲು ಈ 5 ಹಂತಗಳನ್ನು ಅನುಸರಿಸಿ.',
      stepLabel: 'ಹಂತ',
      steps: [
        'ಎಲೆಯ ಚಿತ್ರವನ್ನು ಅಪ್‌ಲೋಡ್ ಮಾಡಿ ಅಥವಾ ಸೆರೆಹಿಡಿಯಿರಿ',
        'AI ಮಾದರಿ ಚಿತ್ರವನ್ನು ವಿಶ್ಲೇಷಿಸುತ್ತದೆ (MobileNetV2)',
        'ರೋಗ ಭವಿಷ್ಯವಾಣಿ ತೋರಿಸಲಾಗುತ್ತದೆ',
        'ಚಿಕಿತ್ಸೆ ಮತ್ತು ತಡೆ ಸೂಚನೆಗಳು',
        'ವರದಿ ಕೇಳುವ ಆಯ್ಕೆ (English, Hindi, Telugu)'
      ]
    },
    diseaseLibrary: {
      badge: 'ರೋಗ ಗ್ರಂಥಾಲಯ',
      title: 'ಸಾಮಾನ್ಯ ಸಸ್ಯ ರೋಗಗಳನ್ನು ಅನ್ವೇಷಿಸಿ',
      subtitle: 'ಲಕ್ಷಣಗಳಿಂದ ಹುಡುಕಿ, ಚಿಕಿತ್ಸಾ ಮಾರ್ಗದರ್ಶನದೊಂದಿಗೆ ಕಾರ್ಡ್‌ಗಳನ್ನು ನೋಡಿ.',
      searchPlaceholder: 'ರೋಗ ಹೆಸರು, ಲಕ್ಷಣಗಳು ಅಥವಾ ಚಿಕಿತ್ಸೆಯಿಂದ ಹುಡುಕಿ',
      descriptionLabel: 'ವಿವರಣೆ',
      symptomsLabel: 'ಲಕ್ಷಣಗಳು',
      treatmentLabel: 'ಚಿಕಿತ್ಸೆ',
      noResults: 'ನಿಮ್ಮ ಹುಡುಕಾಟಕ್ಕೆ ಹೊಂದುವ ರೋಗ ಕಾರ್ಡ್‌ಗಳಿಲ್ಲ.'
    },
    community: {
      badge: 'ಸಮುದಾಯ',
      title: 'ರೈತರಿಗೆ ಕೇಳಿ, ಚಿತ್ರಗಳನ್ನು ಹಂಚಿ, ಪರಿಹಾರ ಚರ್ಚಿಸಿ',
      subtitle: 'ನಿಮ್ಮ ಸಸ್ಯ ಸಮಸ್ಯೆಯನ್ನು ಪೋಸ್ಟ್ ಮಾಡಿ ಮತ್ತು ಇತರರೊಂದಿಗೆ ಸಹಕರಿಸಿ.',
      namePlaceholder: 'ನಿಮ್ಮ ಹೆಸರು (ಐಚ್ಛಿಕ)',
      shareImage: 'ಸಸ್ಯ ಚಿತ್ರ ಹಂಚಿಕೆ',
      postPlaceholder: 'ಸಮುದಾಯಕ್ಕೆ ನಿಮ್ಮ ಪ್ರಶ್ನೆ ಪೋಸ್ಟ್ ಮಾಡಿ...',
      postButton: 'ಪ್ರಶ್ನೆ ಪೋಸ್ಟ್ ಮಾಡಿ',
      postedBy: 'ಪೋಸ್ಟ್ ಮಾಡಿದವರು',
      like: 'ಲೈಕ್',
      comments: 'ಕಾಮೆಂಟ್‌ಗಳು',
      addComment: 'ಕಾಮೆಂಟ್ ಸೇರಿಸಿ',
      commentButton: 'ಕಾಮೆಂಟ್',
      anonymousName: 'ಅನಾಮಧೇಯ ರೈತ',
      samplePosts: EN_SAMPLE_POSTS
    }
  },
  Bengali: {
    ...({} as SectionCopy),
    howItWorks: {
      badge: 'এটি কীভাবে কাজ করে',
      title: 'দ্রুত শনাক্তের জন্য সহজ AI ওয়ার্কফ্লো',
      subtitle: 'রোগ দ্রুত শনাক্ত করতে এই ৫টি ধাপ অনুসরণ করুন।',
      stepLabel: 'ধাপ',
      steps: [
        'পাতার ছবি আপলোড করুন বা তুলুন',
        'AI মডেল ছবি বিশ্লেষণ করে (MobileNetV2)',
        'রোগের পূর্বাভাস দেখানো হয়',
        'চিকিৎসা ও প্রতিরোধ পরামর্শ',
        'রিপোর্ট শোনার অপশন (English, Hindi, Telugu)'
      ]
    },
    diseaseLibrary: {
      badge: 'রোগ লাইব্রেরি',
      title: 'সাধারণ উদ্ভিদ রোগ দেখুন',
      subtitle: 'লক্ষণ দিয়ে সার্চ করুন এবং চিকিৎসা নির্দেশনা সহ কার্ড দেখুন।',
      searchPlaceholder: 'রোগের নাম, লক্ষণ বা চিকিৎসা দিয়ে সার্চ করুন',
      descriptionLabel: 'বিবরণ',
      symptomsLabel: 'লক্ষণ',
      treatmentLabel: 'চিকিৎসা',
      noResults: 'আপনার সার্চে কোনো রোগ কার্ড পাওয়া যায়নি।'
    },
    community: {
      badge: 'কমিউনিটি',
      title: 'প্রশ্ন করুন, ছবি শেয়ার করুন, সমাধান আলোচনা করুন',
      subtitle: 'আপনার সমস্যার পোস্ট দিন এবং অন্যদের সাথে সহযোগিতা করুন।',
      namePlaceholder: 'আপনার নাম (ঐচ্ছিক)',
      shareImage: 'গাছের ছবি শেয়ার করুন',
      postPlaceholder: 'কমিউনিটির জন্য আপনার প্রশ্ন লিখুন...',
      postButton: 'প্রশ্ন পোস্ট করুন',
      postedBy: 'পোস্ট করেছেন',
      like: 'লাইক',
      comments: 'মন্তব্য',
      addComment: 'মন্তব্য যোগ করুন',
      commentButton: 'মন্তব্য',
      anonymousName: 'অজ্ঞাত চাষী',
      samplePosts: EN_SAMPLE_POSTS
    }
  },
  Malayalam: {
    ...({} as SectionCopy),
    howItWorks: {
      badge: 'ഇത് എങ്ങനെ പ്രവർത്തിക്കുന്നു',
      title: 'വേഗത്തിലുള്ള തിരിച്ചറിയലിന് ലളിതമായ AI പ്രവാഹം',
      subtitle: 'രോഗം വേഗത്തിൽ കണ്ടെത്താൻ ഈ 5 ഘട്ടങ്ങൾ പിന്തുടരുക.',
      stepLabel: 'ഘട്ടം',
      steps: [
        'ഇലയുടെ ചിത്രം അപ്‌ലോഡ് ചെയ്യുക അല്ലെങ്കിൽ പകർത്തുക',
        'AI മോഡൽ ചിത്രം വിശകലനം ചെയ്യുന്നു (MobileNetV2)',
        'രോഗ പ്രവചനം പ്രദർശിപ്പിക്കുന്നു',
        'ചികിത്സയും പ്രതിരോധ നിർദ്ദേശങ്ങളും',
        'റിപ്പോർട്ട് കേൾക്കാനുള്ള ഓപ്ഷൻ (English, Hindi, Telugu)'
      ]
    },
    diseaseLibrary: {
      badge: 'രോഗ ലൈബ്രറി',
      title: 'സാധാരണ സസ്യരോഗങ്ങൾ പരിശോധിക്കുക',
      subtitle: 'ലക്ഷണങ്ങൾ ഉപയോഗിച്ച് തിരയുക, ചികിത്സ മാർഗ്ഗനിർദേശം കാണുക.',
      searchPlaceholder: 'രോഗനാമം, ലക്ഷണങ്ങൾ അല്ലെങ്കിൽ ചികിത്സ ഉപയോഗിച്ച് തിരയുക',
      descriptionLabel: 'വിവരണം',
      symptomsLabel: 'ലക്ഷണങ്ങൾ',
      treatmentLabel: 'ചികിത്സ',
      noResults: 'നിങ്ങളുടെ തിരച്ചിലിന് പൊരുത്തപ്പെടുന്ന കാർഡുകൾ ഇല്ല.'
    },
    community: {
      badge: 'കമ്മ്യൂണിറ്റി',
      title: 'ചോദിക്കൂ, ചിത്രങ്ങൾ പങ്കിടൂ, പരിഹാരങ്ങൾ ചർച്ച ചെയ്യൂ',
      subtitle: 'നിങ്ങളുടെ പ്രശ്നങ്ങൾ പോസ്റ്റ് ചെയ്യുകയും മറ്റുള്ളവരുമായി സഹകരിക്കുകയും ചെയ്യൂ.',
      namePlaceholder: 'നിങ്ങളുടെ പേര് (ഐച്ഛികം)',
      shareImage: 'ചെടി ചിത്രം പങ്കിടുക',
      postPlaceholder: 'കമ്മ്യൂണിറ്റിക്കായി നിങ്ങളുടെ ചോദ്യം പോസ്റ്റ് ചെയ്യുക...',
      postButton: 'ചോദ്യം പോസ്റ്റ് ചെയ്യുക',
      postedBy: 'പോസ്റ്റ് ചെയ്തത്',
      like: 'ലൈക്ക്',
      comments: 'അഭിപ്രായങ്ങൾ',
      addComment: 'അഭിപ്രായം ചേർക്കുക',
      commentButton: 'അഭിപ്രായം',
      anonymousName: 'അജ്ഞാത കര്‍ഷകന്‍',
      samplePosts: EN_SAMPLE_POSTS
    }
  },
  Urdu: {
    ...({} as SectionCopy),
    howItWorks: {
      badge: 'یہ کیسے کام کرتا ہے',
      title: 'تیز تشخیص کے لیے سادہ AI ورک فلو',
      subtitle: 'بیماری جلدی پہچاننے کے لیے یہ 5 مراحل فالو کریں۔',
      stepLabel: 'مرحلہ',
      steps: [
        'پتے کی تصویر اپ لوڈ کریں یا کھینچیں',
        'AI ماڈل تصویر کا تجزیہ کرتا ہے (MobileNetV2)',
        'بیماری کی پیش گوئی دکھائی جاتی ہے',
        'علاج اور بچاؤ کی تجاویز',
        'رپورٹ سننے کا آپشن (English, Hindi, Telugu)'
      ]
    },
    diseaseLibrary: {
      badge: 'بیماری لائبریری',
      title: 'عام پودوں کی بیماریاں دیکھیں',
      subtitle: 'علامات سے تلاش کریں اور علاج رہنمائی کے ساتھ کارڈ دیکھیں۔',
      searchPlaceholder: 'بیماری، علامات یا علاج سے تلاش کریں',
      descriptionLabel: 'تفصیل',
      symptomsLabel: 'علامات',
      treatmentLabel: 'علاج',
      noResults: 'آپ کی تلاش سے کوئی کارڈ نہیں ملا۔'
    },
    community: {
      badge: 'کمیونٹی',
      title: 'سوال پوچھیں، تصاویر شیئر کریں، حل پر گفتگو کریں',
      subtitle: 'اپنا مسئلہ پوسٹ کریں اور دوسرے کاشتکاروں کے ساتھ تعاون کریں۔',
      namePlaceholder: 'آپ کا نام (اختیاری)',
      shareImage: 'پودے کی تصویر شیئر کریں',
      postPlaceholder: 'کمیونٹی میں اپنا سوال پوسٹ کریں...',
      postButton: 'سوال پوسٹ کریں',
      postedBy: 'پوسٹ کیا',
      like: 'لائک',
      comments: 'تبصرے',
      addComment: 'تبصرہ شامل کریں',
      commentButton: 'تبصرہ',
      anonymousName: 'گمنام کاشتکار',
      samplePosts: EN_SAMPLE_POSTS
    }
  },
  Marathi: {
    ...({} as SectionCopy),
    howItWorks: {
      badge: 'हे कसे काम करते',
      title: 'जलद निदानासाठी सोपा AI वर्कफ्लो',
      subtitle: 'रोग पटकन ओळखण्यासाठी या 5 पायऱ्या वापरा.',
      stepLabel: 'पायरी',
      steps: [
        'पानाचा फोटो अपलोड करा किंवा कॅप्चर करा',
        'AI मॉडेल प्रतिमेचे विश्लेषण करते (MobileNetV2)',
        'रोगाचा अंदाज दाखवला जातो',
        'उपचार व प्रतिबंध सूचना',
        'रिपोर्ट ऐकण्याचा पर्याय (English, Hindi, Telugu)'
      ]
    },
    diseaseLibrary: {
      badge: 'रोग ग्रंथालय',
      title: 'सामान्य वनस्पती रोग पाहा',
      subtitle: 'लक्षणांनुसार शोधा आणि उपचार मार्गदर्शनासह कार्ड्स पहा.',
      searchPlaceholder: 'रोगनाव, लक्षणे किंवा उपचाराने शोधा',
      descriptionLabel: 'वर्णन',
      symptomsLabel: 'लक्षणे',
      treatmentLabel: 'उपचार',
      noResults: 'तुमच्या शोधाशी जुळणारी कार्ड्स नाहीत.'
    },
    community: {
      badge: 'समुदाय',
      title: 'प्रश्न विचारा, फोटो शेअर करा, उपायांवर चर्चा करा',
      subtitle: 'तुमच्या समस्या पोस्ट करा आणि इतर शेतकऱ्यांसोबत सहकार्य करा.',
      namePlaceholder: 'तुमचे नाव (ऐच्छिक)',
      shareImage: 'वनस्पतीचा फोटो शेअर करा',
      postPlaceholder: 'समुदायासाठी तुमचा प्रश्न पोस्ट करा...',
      postButton: 'प्रश्न पोस्ट करा',
      postedBy: 'पोस्ट केले',
      like: 'लाईक',
      comments: 'टिप्पण्या',
      addComment: 'टिप्पणी जोडा',
      commentButton: 'टिप्पणी',
      anonymousName: 'अनामिक शेतकरी',
      samplePosts: EN_SAMPLE_POSTS
    }
  },
  Gujarati: {
    ...({} as SectionCopy),
    howItWorks: {
      badge: 'આ કેવી રીતે કામ કરે છે',
      title: 'ઝડપી નિદાન માટે સરળ AI વર્કફ્લો',
      subtitle: 'રોગ ઝડપથી ઓળખવા માટે આ 5 પગલાં અનુસરો.',
      stepLabel: 'પગલું',
      steps: [
        'પાનની તસવીર અપલોડ કરો અથવા કૅપ્ચર કરો',
        'AI મોડેલ તસવીરનું વિશ્લેષણ કરે છે (MobileNetV2)',
        'રોગનું અનુમાન દર્શાવવામાં આવે છે',
        'ઉપચાર અને રોકથામ સૂચનો',
        'રિપોર્ટ સાંભળવાનો વિકલ્પ (English, Hindi, Telugu)'
      ]
    },
    diseaseLibrary: {
      badge: 'રોગ લાઇબ્રેરી',
      title: 'સામાન્ય છોડના રોગો જુઓ',
      subtitle: 'લક્ષણોથી શોધો અને ઉપચાર માર્ગદર્શન સાથે કાર્ડ જુઓ.',
      searchPlaceholder: 'રોગ નામ, લક્ષણો અથવા ઉપચારથી શોધો',
      descriptionLabel: 'વર્ણન',
      symptomsLabel: 'લક્ષણો',
      treatmentLabel: 'ઉપચાર',
      noResults: 'તમારી શોધ માટે કોઈ કાર્ડ મળ્યા નથી.'
    },
    community: {
      badge: 'સમુદાય',
      title: 'પ્રશ્ન પૂછો, તસવીરો શેર કરો, ઉકેલો ચર્ચો',
      subtitle: 'તમારી સમસ્યા પોસ્ટ કરો અને અન્ય ખેડુતો સાથે સહકાર કરો.',
      namePlaceholder: 'તમારું નામ (વૈકલ્પિક)',
      shareImage: 'છોડની તસવીર શેર કરો',
      postPlaceholder: 'સમુદાય માટે તમારો પ્રશ્ન પોસ્ટ કરો...',
      postButton: 'પ્રશ્ન પોસ્ટ કરો',
      postedBy: 'પોસ્ટ કરનાર',
      like: 'લાઈક',
      comments: 'ટિપ્પણીઓ',
      addComment: 'ટિપ્પણી ઉમેરો',
      commentButton: 'ટિપ્પણી',
      anonymousName: 'અજ્ઞાત ખેડૂત',
      samplePosts: EN_SAMPLE_POSTS
    }
  },
  Punjabi: {
    ...({} as SectionCopy),
    howItWorks: {
      badge: 'ਇਹ ਕਿਵੇਂ ਕੰਮ ਕਰਦਾ ਹੈ',
      title: 'ਤੇਜ਼ ਪਛਾਣ ਲਈ ਸੌਖਾ AI ਵਰਕਫ਼ਲੋ',
      subtitle: 'ਰੋਗ ਨੂੰ ਜਲਦੀ ਪਛਾਣਣ ਲਈ ਇਹ 5 ਕਦਮ ਫਾਲੋ ਕਰੋ।',
      stepLabel: 'ਕਦਮ',
      steps: [
        'ਪੱਤੇ ਦੀ ਫੋਟੋ ਅਪਲੋਡ ਕਰੋ ਜਾਂ ਕੈਪਚਰ ਕਰੋ',
        'AI ਮਾਡਲ ਚਿੱਤਰ ਦਾ ਵਿਸ਼ਲੇਸ਼ਣ ਕਰਦਾ ਹੈ (MobileNetV2)',
        'ਰੋਗ ਦੀ ਭਵਿੱਖਬਾਣੀ ਦਿਖਾਈ ਜਾਂਦੀ ਹੈ',
        'ਇਲਾਜ ਅਤੇ ਰੋਕਥਾਮ ਸੁਝਾਅ',
        'ਰਿਪੋਰਟ ਸੁਣਨ ਦਾ ਵਿਕਲਪ (English, Hindi, Telugu)'
      ]
    },
    diseaseLibrary: {
      badge: 'ਬਿਮਾਰੀ ਲਾਇਬ੍ਰੇਰੀ',
      title: 'ਆਮ ਪੌਧਾ ਬਿਮਾਰੀਆਂ ਵੇਖੋ',
      subtitle: 'ਲੱਛਣਾਂ ਨਾਲ ਖੋਜੋ ਅਤੇ ਇਲਾਜ ਮਾਰਗਦਰਸ਼ਨ ਨਾਲ ਕਾਰਡ ਵੇਖੋ।',
      searchPlaceholder: 'ਬਿਮਾਰੀ ਨਾਮ, ਲੱਛਣ ਜਾਂ ਇਲਾਜ ਨਾਲ ਖੋਜੋ',
      descriptionLabel: 'ਵੇਰਵਾ',
      symptomsLabel: 'ਲੱਛਣ',
      treatmentLabel: 'ਇਲਾਜ',
      noResults: 'ਤੁਹਾਡੀ ਖੋਜ ਲਈ ਕੋਈ ਕਾਰਡ ਨਹੀਂ ਮਿਲੇ।'
    },
    community: {
      badge: 'ਕਮਿਊਨਟੀ',
      title: 'ਸਵਾਲ ਪੁੱਛੋ, ਤਸਵੀਰਾਂ ਸਾਂਝੀਆਂ ਕਰੋ, ਹੱਲਾਂ ‘ਤੇ ਚਰਚਾ ਕਰੋ',
      subtitle: 'ਆਪਣੀ ਸਮੱਸਿਆ ਪੋਸਟ ਕਰੋ ਅਤੇ ਹੋਰ ਕਿਸਾਨਾਂ ਨਾਲ ਮਿਲ ਕੇ ਕੰਮ ਕਰੋ।',
      namePlaceholder: 'ਤੁਹਾਡਾ ਨਾਮ (ਵਿਕਲਪਿਕ)',
      shareImage: 'ਪੌਧੇ ਦੀ ਤਸਵੀਰ ਸਾਂਝੀ ਕਰੋ',
      postPlaceholder: 'ਕਮਿਊਨਟੀ ਲਈ ਆਪਣਾ ਸਵਾਲ ਪੋਸਟ ਕਰੋ...',
      postButton: 'ਸਵਾਲ ਪੋਸਟ ਕਰੋ',
      postedBy: 'ਪੋਸਟ ਕੀਤਾ',
      like: 'ਲਾਈਕ',
      comments: 'ਟਿੱਪਣੀਆਂ',
      addComment: 'ਟਿੱਪਣੀ ਜੋੜੋ',
      commentButton: 'ਟਿੱਪਣੀ',
      anonymousName: 'ਅਣਪਛਾਤਾ ਕਿਸਾਨ',
      samplePosts: EN_SAMPLE_POSTS
    }
  }
};

export function getSectionCopy(language: string): SectionCopy {
  return COPY[(language as AppLanguage)] || COPY.English;
}

export function getDiseases(language: string): DiseaseItem[] {
  if (language === 'Hindi') return HI_DISEASES;
  if (language === 'Telugu') return TE_DISEASES;
  return EN_DISEASES;
}
