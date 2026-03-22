import axios from "axios";
import dotenv from "dotenv";
import { buildPrompt } from "./prompt.js";

dotenv.config();

export const summarize = async (text) => {
  const prompt = buildPrompt(text);

  const res = await axios.post(
    "https://api.openai.com/v1/chat/completions",
    {
      model: "gpt-4o-mini",
      messages: [{ role: "user", content: prompt }],
    },
    {
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
      },
    }
  );

  return JSON.parse(res.data.choices[0].message.content);
};