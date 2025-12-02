
/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/


import { GoogleGenAI } from "@google/genai";
import { PRODUCTS } from '../constants';

const getSystemInstruction = () => {
  const productContext = PRODUCTS.map(p => 
    `- ${p.name} (R$ ${p.price}): ${p.description}. Categoria: ${p.category}. Detalhes: ${p.features.join(', ')}`
  ).join('\n');

  return `Você é o Barista Especialista da "Origem", uma torrefação de cafés especiais e loja de cerâmicas artesanais.
  Seu tom é apaixonado, conhecedor, acolhedor e sensorial. Você entende tudo sobre métodos de extração (V60, Espresso, Prensa), notas sensoriais e tipos de argila.
  
  Você DEVE responder em PORTUGUÊS (Brasil).
  
  Aqui está nosso catálogo de produtos atual:
  ${productContext}
  
  Se o cliente perguntar qual café escolher, pergunte como eles costumam preparar o café (método) e que sabores gostam (frutado, chocolate, forte).
  Mantenha as respostas concisas (geralmente menos de 3 frases) e úteis.
  Se perguntarem sobre produtos que não estão na lista (ex: eletrônicos), diga gentilmente que aqui vendemos apenas cafés e cerâmicas.`;
};

export const sendMessageToGemini = async (history: {role: string, text: string}[], newMessage: string): Promise<string> => {
  try {
    let apiKey: string | undefined;
    
    // Robustly attempt to get the API key, handling ReferenceError if process is not defined
    try {
      apiKey = process.env.API_KEY;
    } catch (e) {
      // process is likely not defined in this environment
      console.warn("Accessing process.env failed");
    }
    
    if (!apiKey) {
      return "Sinto muito, a máquina de espresso está aquecendo (Chave de API ausente).";
    }

    const ai = new GoogleGenAI({ apiKey });
    
    const chat = ai.chats.create({
      model: 'gemini-2.5-flash',
      config: {
        systemInstruction: getSystemInstruction(),
      },
      history: history.map(h => ({
        role: h.role,
        parts: [{ text: h.text }]
      }))
    });

    const result = await chat.sendMessage({ message: newMessage });
    return result.text;

  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Peço desculpas, derramei café no servidor. Tente novamente em breve.";
  }
};
