import { summarize } from "./llm.js";

const inputText = process.argv.slice(2).join(" ");

if (!inputText) {
  console.log("❌ Please provide text input");
  process.exit(1);
}

(async () => {
  try {
    console.log("⏳ Analyzing...\n");

    const result = await summarize(inputText);

    console.log("✅ Summary:");
    console.log(result.summary);

    console.log("\n📌 Key Points:");
    result.keyPoints.forEach((p, i) => {
      console.log(`${i + 1}. ${p}`);
    });

    console.log("\n💬 Sentiment:");
    console.log(result.sentiment);

  } catch (err) {
    console.error("❌ Error:", err.message);
  }
})();