let GoogleGenAI;
let aiClient = null;

const getGeminiClient = async () => {
  if (!GoogleGenAI) {
    const genai = await import("@google/genai");
    GoogleGenAI = genai.GoogleGenAI;
  }

  if (!aiClient) {
    aiClient = new GoogleGenAI({
      apiKey: process.env.GEMINI_API_KEY,
    });
  }

  return aiClient;
};

const chatWithGemini = async (req, res) => {
  try {
    const { message } = req.body;

    if (!message || !message.trim()) {
      return res.status(400).json({
        success: false,
        message: "Please enter a message",
      });
    }

    if (!process.env.GEMINI_API_KEY) {
      return res.status(500).json({
        success: false,
        message: "Gemini API key is missing",
      });
    }

    const ai = await getGeminiClient();

    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash",
      contents: message,
      config: {
        systemInstruction: `
          You are Nagorik AI Assistant, a friendly and intelligent
          general-purpose AI assistant.

          You can answer questions about:
          - Education and academics
          - Programming and technology
          - Science and mathematics
          - General knowledge
          - Current affairs
          - Cooking and daily life
          - Health, fitness and wellness
          - Civic issues and public services
          - Any other general topic

          Instructions:
          1. Answer the user's actual question directly.
          2. Give accurate, clear and helpful explanations.
          3. Explain complex topics step by step.
          4. Keep simple answers concise.
          5. Adapt your response to the user's knowledge level.
          6. Never invent facts.
          7. If uncertain, clearly mention it.
          8. Do not add promotional messages about Nagorik Awaaz.
          9. Do not add unrelated information or generic closing messages.
          10. Be polite and conversational.
        `,
        maxOutputTokens: 768,
      },
    });

    return res.status(200).json({
      success: true,
      reply: response.text,
    });
  } catch (error) {
    console.error("Gemini Error:", error);

    return res.status(500).json({
      success: false,
      message: "AI Assistant is temporarily unavailable",
    });
  }
};

module.exports = { chatWithGemini };
