require("dotenv").config();
const { GoogleGenAI } = require("@google/genai");

const ai = new GoogleGenAI({});

async function generateCaption(base64ImageFile) {
    const contents = [
        {
            inlineData: {
                mimeType: "image/jpeg",
                data: base64ImageFile,
            },
        },
        { text: "Caption this image." },
    ];

    const response = await ai.models.generateContent({
        model: "gemini-3.5-flash",
        contents: contents,
        config: {
            systemInstruction: "Generate a small caption with hashtags and emojis."
        }
    });
    return response.text;
}

module.exports = generateCaption;