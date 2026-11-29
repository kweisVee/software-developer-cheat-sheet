"use client";

import { useState } from "react";

type Question = {
    id: number; 
    question: string; 
    answer: string | null;
}

export default function QuestionList({ questions } : { questions: Question[]}) {
    
    const [openId, setOpenId] = useState<number | null>(null);
    
    return (
        <ul className="flex flex-col gap-2">
            {questions.map(q => (
                <li key={q.id} onClick={() => setOpenId(openId === q.id ? null : q.id)}
                className="px-4 py-3 rounded-lg cursor-pointer text-white bg-[#1a2438] hover:bg-[#22304a]"
                style={{ border: "1px solud #2a3957"}}>
                    <div className="font-semibold">{q.question}</div>
                    { openId === q.id && 
                        (
                            <>
                                <hr style={{ borderColor: "#8ab4f8" }} className="my-2" />                                                      
                                <div className="bg-[#152036] rounded-lg p-3" style={{ color:"#d5dcea" }}>                                                            
                                    {q.answer}
                                </div> 
                            </>
                        )
                    }
                </li>
            ))}
        </ul>
    );
}