export async function generateFlashcards(topic: string) {
  const apiKey = process.env.COHERE_API_KEY;
  if (!apiKey) throw new Error("Missing Cohere API key");

  const res = await fetch("https://api.cohere.ai/v1/generate", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      model: "command-xlarge-nightly",
      prompt: `Generate 5 study flashcards about ${topic}.
                Respond in JSON format as an array of objects with "question" and "answer".`,
      max_tokens: 300,
      temperature: 0.7,
    }),
  });

  const data = await res.json();
  let text = data.generations?.[0]?.text || "[]";
  try {
    return JSON.parse(text);
  } catch {
    return [];
  }
}
