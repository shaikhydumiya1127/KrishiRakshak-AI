
export interface PredictionResult {
  diseaseName: string;
  confidence: number;
  description: string;
  treatmentSteps: string[];
  youtubeSearchQuery: string;
  structuredInfo?: {
    cause: string;
    spread: string;
    prevention: string;
  };
}

export async function analyzePlantImage(
  base64Image: string,
  language: string = "English"
): Promise<PredictionResult> {
  const response = await fetch("/api/ai/analyze", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ base64Image, language }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Plant analysis failed");
  }

  return data as PredictionResult;
}

export async function chatWithAssistant(
  message: string,
  history: any[],
  language: string = "English"
) {
  const response = await fetch("/api/ai/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ message, history, language }),
  });

  const data = await response.json();

  if (!response.ok) {
    throw new Error(data.error || "Assistant request failed");
  }

  return data.text as string;
}

export async function speakText(
  text: string,
  language: string = "English"
) {
  const cleanText = text
    .replace(/[#*`_~]/g, "")
    .replace(/\[([^\]]+)\]\([^\)]+\)/g, "$1")
    .replace(/\n+/g, " ")
    .trim()
    .slice(0, 1000);

  if (!window.speechSynthesis) {
    console.error("Speech synthesis is not supported in this browser");
    return;
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(cleanText);

  const langCodes: Record<string, string> = {
    English: "en-IN",
    Hindi: "hi-IN",
    Telugu: "te-IN",
    Tamil: "ta-IN",
    Kannada: "kn-IN",
    Bengali: "bn-IN",
    Malayalam: "ml-IN",
    Urdu: "ur-PK",
    Marathi: "mr-IN",
    Gujarati: "gu-IN",
    Punjabi: "pa-IN",
  };

  const targetLangCode = langCodes[language] || "en-IN";
  utterance.lang = targetLangCode;

  const voices = window.speechSynthesis.getVoices();
  const langPrefix = targetLangCode.split("-")[0];

  const voice =
    voices.find((v) => v.lang === targetLangCode) ||
    voices.find((v) => v.lang.startsWith(langPrefix)) ||
    voices.find(
      (v) => v.name.includes("Google") && v.lang.startsWith(langPrefix)
    );

  if (voice) {
    utterance.voice = voice;
  }

  utterance.rate = 0.9;
  utterance.pitch = 1;

  window.speechSynthesis.speak(utterance);
}
