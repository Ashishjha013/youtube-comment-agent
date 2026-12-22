import { fetchComments } from "./services/youtube.js";
import { analyzeComment } from "./services/analyze.js";
import { generateReply } from "./services/reply.js";

async function main() {
  const comments = await fetchComments("aSWyN7kUcXM");

  for (const item of comments) {
    const result = await analyzeComment(item.comment);

    let reply = null;

    if (result.sentiment === "positive" && result.shouldReply === true) {
      const generated = await generateReply(item.comment);
      reply = generated.reply;
    }

    console.log(`
────────────────────────────────────
👤 Author: ${item.author}
🌐 Language: ${result.language}
📊 Sentiment: ${result.sentiment}
💬 Comment: ${item.comment}
🤖 AI Draft: ${reply ?? "Skipped"}
────────────────────────────────────
`);
  }
}

main();
