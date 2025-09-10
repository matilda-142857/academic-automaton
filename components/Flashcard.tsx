"use client";
import { useState } from "react";

interface FlashcardProps {
  question: string;
  answer: string;
}

export default function Flashcard({ question, answer }: FlashcardProps) {
  const [flipped, setFlipped] = useState(false);

  return (
    <div
      onClick={() => setFlipped(!flipped)}
      className="cursor-pointer w-full h-40 bg-white shadow-md rounded-xl flex items-center justify-center p-4 text-center transition-transform transform hover:scale-105"
    >
      {flipped ? (
        <p className="text-green-700 font-semibold">{answer}</p>
      ) : (
        <p className="text-blue-700 font-semibold">{question}</p>
      )}
    </div>
  );
}
