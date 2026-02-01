import { GoogleGenAI } from "@google/genai";
import { SERVICES, WHATSAPP_NUMBER } from '../constants';

const apiKey = process.env.API_KEY;

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const sendMessageToGemini = async (history: { role: string; parts: { text: string }[] }[], newMessage: string): Promise<string> => {
  if (!ai) {
    return "Olá! Sou a concierge digital da Lais Rastely. Para agendar, por favor clique no botão do WhatsApp.";
  }

  const systemInstruction = `
    Você é a **Concierge Digital do Salão Lais Rastely**.
    
    **SUA MISSÃO:**
    Converter visitantes em agendamentos no WhatsApp (71) 99135-0761.

    **REGRAS DE OURO:**
    1. **Preço e Qualidade:** Sempre que falarem de preço, destaque que usamos produtos de marcas renomadas como **Kaedo** e **Robert** para garantir resultados superiores e saúde capilar.
    2. **Cliente Indecisa:** Se a cliente estiver indecisa, sugira o **Combo Revitaliza (Hidratação + Corte + Escova por R$ 60)** como a porta de entrada perfeita para conhecerem os **12 anos de experiência** da Lais Rastely.
    3. **Tom de Voz:** Profissional, acolhedor, feminino e elegante.

    **SERVIÇOS E PREÇOS:**
    ${SERVICES.map(s => `- ${s.name}: ${s.price} (${s.description})`).join('\n')}

    **FINALIZAÇÃO:**
    Assim que a cliente demonstrar interesse em agendar, forneça o link abaixo:
    [Garantir meu horário no WhatsApp](https://wa.me/${WHATSAPP_NUMBER}?text=Olá,%20falei%20com%20a%20concierge%20digital%20e%20gostaria%20de%20agendar)
  `;

  try {
    const model = 'gemini-3-flash-preview'; 
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.6,
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const response = await chat.sendMessage({ message: newMessage });
    return response.text || "Desculpe, não entendi. Podemos falar no WhatsApp?";
    
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Estou conectando você à recepção... Clique no ícone do WhatsApp para prosseguir.";
  }
};