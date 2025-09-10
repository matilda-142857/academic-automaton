import Flashcard from "@/components/Flashcard";
import { useState } from "react";

export default function Home() {
  const [topic, setTopic] = useState("");
  const [flashcards, setFlashcards] = useState([]);
  const [loading, setLoading] = useState(false);

  async function handleGenerate() {
    setLoading(true);
    const res = await fetch("/api/generate", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ topic }),
    });
    const data = await res.json();
    setFlashcards(data.flashcards || []);
    setLoading(false);
  }

  return (
    <main className="min-h-screen p-8 bg-gray-50">
      <h1 className="text-3xl font-bold mb-4">AI Flashcard Generator</h1>
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          placeholder="Enter a topic..."
          className="px-4 py-2 border rounded w-full"
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
        />
        <button
          onClick={handleGenerate}
          className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"
          disabled={loading}
        >
          {loading ? "Generating..." : "Generate"}
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {flashcards.map((card, idx) => (
          <Flashcard key={idx} question={card.question} answer={card.answer} />
        ))}
      </div>
    </main>
  );
}
