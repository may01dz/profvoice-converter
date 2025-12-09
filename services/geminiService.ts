import { GoogleGenAI, Modality } from "@google/genai";
import { VoicePersona, SecondaryLanguage } from "../types";

// Initialize Gemini Client
const getClient = () => {
  const apiKey = process.env.API_KEY;
  if (!apiKey) {
    throw new Error("API Key is missing. Please ensure process.env.API_KEY is available.");
  }
  return new GoogleGenAI({ apiKey });
};

export const transcribeAudio = async (base64Audio: string, mimeType: string, secondaryLang: SecondaryLanguage): Promise<string> => {
  const ai = getClient();
  
  let langInstruction = "";
  if (secondaryLang === 'French') {
    langInstruction = "The audio is in Arabic mixed with French scientific terms. Transcribe the French terms in French script and Arabic in Arabic script.";
  } else if (secondaryLang === 'English') {
    langInstruction = "The audio is in Arabic mixed with English scientific terms. Transcribe the English terms in English script and Arabic in Arabic script.";
  } else {
    langInstruction = "The audio is primarily in Arabic.";
  }

  const prompt = `
  You are an expert academic transcriber. 
  Please transcribe the following audio file.
  ${langInstruction}
  
  Guidelines:
  1. Transcribe the content accurately.
  2. **Format the output into clear, logical paragraphs separated by double line breaks.**
  3. **Ensure punctuation is used correctly to facilitate natural reading and pausing.**
  4. Ensure chemical/scientific terms are spelled correctly in their respective languages.
  5. Output ONLY the raw text. Do not add markdown formatting (like bold/italic) or introductory phrases.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: mimeType,
              data: base64Audio
            }
          },
          { text: prompt }
        ]
      }
    });

    if (response.text) {
      return response.text;
    }
    throw new Error("No transcription text returned.");
  } catch (error) {
    console.error("Transcription Error:", error);
    throw error;
  }
};

export const extractTextFromPDF = async (base64Pdf: string, secondaryLang: SecondaryLanguage): Promise<string> => {
  const ai = getClient();
  
  let langInstruction = "";
  if (secondaryLang === 'French') {
    langInstruction = "The document contains Arabic text mixed with French scientific terms.";
  } else if (secondaryLang === 'English') {
    langInstruction = "The document contains Arabic text mixed with English scientific terms.";
  }

  const prompt = `
  You are an expert academic assistant designed to convert written lectures into spoken scripts.
  Extract the main text content from this PDF document.
  ${langInstruction}
  
  Guidelines:
  1. Extract all relevant lecture text.
  2. Ignore page numbers, headers, footers, and decorative text.
  3. **Reformat the text to be read naturally: join broken lines within sentences, but preserve logical paragraph breaks with double newlines.**
  4. **Ensure punctuation is optimized for reading aloud (e.g., periods at end of sentences).**
  5. Ensure chemical/scientific terms are preserved correctly.
  6. Output ONLY the raw extracted text suitable for TTS. Do not add markdown blocks or explanations.
  `;

  try {
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash',
      contents: {
        parts: [
          {
            inlineData: {
              mimeType: 'application/pdf',
              data: base64Pdf
            }
          },
          { text: prompt }
        ]
      }
    });

    if (response.text) {
      return response.text;
    }
    throw new Error("No text extracted from PDF.");
  } catch (error) {
    console.error("PDF Extraction Error:", error);
    throw error;
  }
};

export const generateSpeech = async (text: string, voice: VoicePersona): Promise<string> => {
  const ai = getClient();

  try {
    // Generate speech using the specific model and voice config
    const response = await ai.models.generateContent({
      model: 'gemini-2.5-flash-preview-tts',
      contents: {
        parts: [{ text: text }]
      },
      config: {
        responseModalities: [Modality.AUDIO],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: voice
            }
          }
        }
      }
    });

    const audioData = response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data;
    if (audioData) {
      return audioData;
    }
    throw new Error("No audio data returned from generation.");
  } catch (error) {
    console.error("TTS Generation Error:", error);
    throw error;
  }
};