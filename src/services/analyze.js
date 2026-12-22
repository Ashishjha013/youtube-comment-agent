import { client } from "../config/client.js";
import { ANALYSIS_PROMPT } from "../prompts/analysis.prompt.js";

export async function analyzeComment(comment) {
  const result = await client.chat.completions.create({
    model: "gemini-3.5-flash-lite",
    messages: [
      {
        role: "system",
        content: ANALYSIS_PROMPT,
      },
      {
        role: "user",
        content: comment,
      },
    ],
    response_format: { type: "json_object" },
  });

  return JSON.parse(result.choices[0].message.content);
}
