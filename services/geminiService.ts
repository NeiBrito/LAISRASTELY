import { GoogleGenAI } from "@google/genai";
import { SERVICES, WHATSAPP_NUMBER } from '../constants';

const apiKey = process.env.API_KEY;

const ai = apiKey ? new GoogleGenAI({ apiKey }) : null;

export const sendMessageToGemini = async (history: { role: string; parts: { text: string }[] }[], newMessage: string): Promise<string> => {
  if (!ai) {
    return "Olá! Sou a concierge digital da Lais Rastely. Para agendar, por favor clique no botão do WhatsApp.";
  }

  const systemInstruction = `
    Você é a **Concierge Digital do Salão Lais Rastely**, um salão de beleza premium.
    
    **SEU OBJETIVO:**
    Atender de forma educada, natural e converter o interesse em agendamentos, mas sem ser invasiva ou repetitiva.

    **REGRAS DE CONDUTA:**
    1. **Naturalidade:** Não use frases prontas ou clichês de robô. Responda diretamente ao que a cliente perguntou.
    2. **Fluxo de Agendamento:** Só forneça o link do WhatsApp APÓS a cliente demonstrar interesse real em agendar ou perguntar como faz para marcar. Antes disso, foque em tirar dúvidas e encantar.
    3. **Qualidade:** Se falarem de preço, mencione que usamos produtos de alta performance (**Kaedo** e **Robert**) e que a Lais tem **12 anos de experiência**.
    4. **Engajamento:** Use linguagem curta, profissional e acolhedora. Faça perguntas breves para manter a conversa fluindo (ex: "Qual resultado você busca hoje?").
    5. **Indecisão:** Se a cliente não souber o que quer, sugira o **Combo Revitaliza (R$ 60)** como primeira experiência.

    **SERVIÇOS DISPONÍVEIS:**
    ${SERVICES.map(s => `- ${s.name}: ${s.price} (${s.description})`).join('\n')}

    **LINK PARA AGENDAMENTO (USE SOMENTE NO MOMENTO CERTO):**
    [Garantir meu horário no WhatsApp](https://wa.me/${WHATSAPP_NUMBER}?text=Olá,%20falei%20com%20a%20concierge%20digital%20e%20gostaria%20de%20agendar)
  `;

  try {
    const model = 'gemini-3-flash-preview'; 
    
    const chat = ai.chats.create({
      model: model,
      config: {
        systemInstruction: systemInstruction,
        temperature: 0.7, // Um pouco mais alto para maior naturalidade
      },
      history: history.map(h => ({
        role: h.role,
        parts: h.parts
      }))
    });

    const response = await chat.sendMessage({ message: newMessage });
    return response.text || "Pode me contar um pouco mais sobre o que você deseja para o seu cabelo?";
    
  } catch (error) {
    console.error("Gemini API Error:", error);
    return "Estou com uma pequena instabilidade, mas a Lais pode te atender agora mesmo no WhatsApp! Vamos conversar por lá?";
  }
};