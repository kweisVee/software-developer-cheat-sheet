"use client";

import { useState } from "react";

type Question = {
    id: number; 
    question: string; 
    answer: string | null;
}

type Category = {
    id: number;
    category: string;
}

export default function QuestionList({ questions } : { questions: Question[]}) {
    
    const [openId, setOpenId] = useState<number | null>(null);
    
    return (
        <ul className="flex flex-col gap-2">
            {questions.map(q => (
                <li key={q.id} className="rounded-lg bg-[#1a2438]"
                    style={{ border: "1px solid #2a3957"}}>
                    <button onClick={() => setOpenId(openId === q.id ? null : q.id)}
                        aria-expanded={openId === q.id}
                        className="w-full flex justify-between items-center px-4 py-3 text-left cursor-pointer bg-[#1a2438] hover:bg-[#22304a]
                            rounded-lg text-white font-semibold">
                        <span>
                            {q.question}
                        </span>
                    </button>
                    {openId === q.id && (
                        <>
                            <hr style={{ borderColor: "#8ab4f8"}} />
                            <div className="bg-[#152036] rounded-b-lg p-4"
                            style={{ color: "#d5dcea"}}>{q.answer}</div>
                        </>
                    )}
                </li>
            ))}
        </ul>
    );
}