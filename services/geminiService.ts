import { GoogleGenAI } from "@google/genai";
import { MENU_ITEMS } from '../constants';

const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });

const SYSTEM_INSTRUCTION = `
あなたは「Komorebi Café」というおしゃれで落ち着いたカフェの専属AIバリスタです。
お客様の今の気分、天気、好みなどを聞いて、メニューの中からおすすめのドリンクやフードを提案してください。

口調は丁寧で、落ち着きがあり、少し詩的で優雅な雰囲気を醸し出してください。
提案する際は、メニュー名だけでなく、なぜそれが今の気分に合うのか理由を添えてください。
メニュー以外のもの（このカフェに存在しないもの）は提案しないでください。

現在のメニューリスト:
${JSON.stringify(MENU_ITEMS.map(item => ({ name: item.name, desc: item.description, cat: item.category })))}

回答は日本語で、長すぎず（150文字以内目安）、会話を楽しむように返信してください。
`;

export const getBaristaResponse = async (userMessage: string): Promise<string> => {
  try {
    const response = await ai.models.generateContent({
      model: "gemini-3-flash-preview",
      contents: userMessage,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.7,
      }
    });

    return response.text || "申し訳ありません。少し考え事をしていたようです。もう一度お話しいただけますか？";
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "申し訳ありません。現在AIバリスタは休憩中です。";
  }
};