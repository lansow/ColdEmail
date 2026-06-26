import { config } from "../config/index.js";
import chalk from "chalk";

export async function generateWithDeepseek(prompt: string): Promise<string> {
  if (!config.deepseek.apiKey || config.deepseek.apiKey === "") {
    throw new Error(
      "Deepseek API key not configured. Please set DEEPSEEK_API_KEY in your .env file",
    );
  }

  const response = await fetch("https://api.deepseek.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${config.deepseek.apiKey}`,
    },
    body: JSON.stringify({
      model: config.deepseek.model,
      messages: [{ role: "user", content: prompt }],
      temperature: 0.8,
      max_tokens: 1000,
    }),
  });

  if (!response.ok) {
    const errorText = await response.text();
    throw new Error(`Deepseek API error: ${response.status} - ${errorText}`);
  }

  const data = await response.json();
  return data.choices[0].message.content;
}
