import OpenAI from "openai";
import dotenv from "dotenv";
dotenv.config();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

export async function parseFoodQuery(userQuery) {
  const response = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      {
        role: "system",
        content:
          "You are a food assistant that converts user queries into structured filters (type, area, price, tags).",
      },
      { role: "user", content: userQuery },
    ],
  });

  return response.choices[0].message.content;
}
