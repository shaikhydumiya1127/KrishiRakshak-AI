import { PredictionResult } from './gemini';

export const fallbackData: Record<string, Record<string, PredictionResult>> = {
  "English": {
    "Healthy": {
      diseaseName: "Healthy",
      confidence: 0.99,
      description: "The plant appears to be in good health with no visible signs of disease or nutrient deficiency.",
      treatmentSteps: [
        "Continue regular watering schedule.",
        "Ensure adequate sunlight for the specific plant species.",
        "Monitor for any changes in leaf color or texture."
      ],
      youtubeSearchQuery: "how to maintain healthy plants at home",
      structuredInfo: {
        cause: "Optimal growing conditions and proper care.",
        spread: "N/A",
        prevention: "Maintain consistent care routines."
      }
    },
    "Generic Disease": {
      diseaseName: "Unknown Condition",
      confidence: 0.5,
      description: "The AI is currently unavailable, but this plant shows signs of distress. Please check for pests or moisture issues.",
      treatmentSteps: [
        "Isolate the plant from others.",
        "Check soil moisture levels.",
        "Inspect under leaves for small insects."
      ],
      youtubeSearchQuery: "common plant diseases and treatments",
      structuredInfo: {
        cause: "Environmental stress or common pathogens.",
        spread: "Can vary; best to isolate the plant.",
        prevention: "Ensure proper spacing and ventilation."
      }
    }
  },
  "Telugu": {
    "Healthy": {
      diseaseName: "ఆరోగ్యకరమైనది",
      confidence: 0.99,
      description: "మొక్క ఆరోగ్యంగా ఉన్నట్లు కనిపిస్తోంది, ఎటువంటి వ్యాధి లేదా పోషకాహార లోపం సంకేతాలు లేవు.",
      treatmentSteps: [
        "క్రమం తప్పకుండా నీరు పోయడం కొనసాగించండి.",
        "మొక్కకు తగినంత సూర్యరశ్మి అందేలా చూడండి.",
        "ఆకుల రంగు లేదా ఆకృతిలో ఏవైనా మార్పులు ఉంటే గమనించండి."
      ],
      youtubeSearchQuery: "మొక్కల సంరక్షణ చిట్కాలు",
      structuredInfo: {
        cause: "సరైన పెరుగుదల పరిస్థితులు మరియు సరైన సంరక్షణ.",
        spread: "వర్తించదు",
        prevention: "స్థిరమైన సంరక్షణ దినచర్యలను నిర్వహించండి."
      }
    },
    "Generic Disease": {
      diseaseName: "తెలియని పరిస్థితి",
      confidence: 0.5,
      description: "AI ప్రస్తుతం అందుబాటులో లేదు, కానీ ఈ మొక్క అనారోగ్య సంకేతాలను చూపుతోంది. దయచేసి తెగుళ్లు లేదా తేమ సమస్యల కోసం తనిఖీ చేయండి.",
      treatmentSteps: [
        "మొక్కను ఇతర మొక్కల నుండి వేరు చేయండి.",
        "నేల తేమ స్థాయిలను తనిఖీ చేయండి.",
        "చిన్న కీటకాల కోసం ఆకుల కింద తనిఖీ చేయండి."
      ],
      youtubeSearchQuery: "మొక్కల వ్యాధులు మరియు చికిత్సలు",
      structuredInfo: {
        cause: "పర్యావరణ ఒత్తిడి లేదా సాధారణ వ్యాధికారక క్రిములు.",
        spread: "మారవచ్చు; మొక్కను వేరు చేయడం ఉత్తమం.",
        prevention: "సరైన అంతరం మరియు గాలి వెలుతురు ఉండేలా చూడండి."
      }
    }
  }
};

export function getFallbackResult(language: string = "English", diseaseName: string = "Generic Disease"): PredictionResult {
  const langData = fallbackData[language] || fallbackData["English"];
  return langData[diseaseName] || langData["Generic Disease"];
}
