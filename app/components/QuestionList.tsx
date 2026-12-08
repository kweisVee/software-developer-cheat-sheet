"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";
import { rowCard, rowHover, answerBg, chevronAnim } from "./styles";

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
                <li key={q.id} className={`rounded-lg ${rowCard}`}
                    style={{ border: "1px solid #2a3957"}}>
                    <button onClick={() => setOpenId(openId === q.id ? null : q.id)}
                        aria-expanded={openId === q.id}
                        className={`w-full flex justify-between items-center px-4 py-3 text-left cursor-pointer ${rowCard} ${rowHover} rounded-lg text-white font-semibold`}>
                        <span>
                            {q.question}
                        </span>
                        <ChevronDown
                            className={`${chevronAnim} ${openId === q.id ? "rotate-180" : ""}`} style={{ color: "#8ab4f8" }} />
                    </button>
                    {openId === q.id && (
                        <>
                            <hr style={{ borderColor: "#8ab4f8"}} />
                            <div className={`${answerBg} rounded-b-lg p-4`}
                            style={{ color: "#d5dcea"}}>{q.answer}</div>
                        </>
                    )}
                </li>
            ))}
        </ul>
    );
}