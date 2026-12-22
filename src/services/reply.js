import { client } from "../config/client.js";
import { REPLY_PROMPT } from "../prompts/reply.prompt.js";

export async function generateReply(comment) {
  const result = await client.chat.completions.create({
    model: "gemini-3.5-flash-lite",
    messages: [
      {
        role: "system",
        content: REPLY_PROMPT,
      },
      {
        role: "user",
        content: comment,
      },
    ],
    response_format: { type: "json_object" },
  });

  const output = result.choices[0].message.content;
  const reply = JSON.parse(output);

  return reply;
}
