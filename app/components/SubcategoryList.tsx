"use client";

import { useState } from "react";
import QuestionList from "./QuestionList";
import { ChevronDown } from "lucide-react";
import { rowCard, rowHover, answerBg, chevronAnim, mutedText } from "./styles";

type Subcategory = {
    id: number; 
    name: string;
}

type Question = {
    id: number; 
    question: string;
    answer: string | null; 
    categoryId: number;
}

export default function SubcategoryList({subcategories, questions} : {
    subcategories: Subcategory[]; 
    questions: Question[];
}) {
    const [openId, setOpenId] = useState<number | null>(null);
    return (
        <ul className="flex flex-col gap-2">
            {subcategories.map(sub => {
                const subQuestions = questions.filter(q => q.categoryId === sub.id);
                return (
                    <li key={sub.id} className={`rounded-[20px] ${rowCard}`} style={{ border: "1px solid #2a3957"}}>
                        <button
                            onClick={() => setOpenId(openId === sub.id ? null : sub.id)}
                            aria-expanded={openId === sub.id}
                            className={`w-full flex justify-between items-center px-6 py-4 text-left ${rowHover} rounded-[20px] text-white`}
                        >
                            <div className="flex items-center gap-3">
                                <span className="text-[20px] font-semibold">{sub.name}</span>
                                <span className="text-[14px] font-normal" style={{ color: mutedText }}>
                                    {subQuestions.length} {subQuestions.length === 1 ? "question" : "questions"}
                                </span>
                            </div>
                            <ChevronDown
                                size={22}
                                className={`${chevronAnim} ${openId === sub.id ? "rotate-180" : ""}`}
                                style={{ color: "#8ab4f8" }}
                            />
                        </button>
                        {openId === sub.id && (
                            <div className={`${answerBg} rounded-b-[20px] p-3`}>
                                <QuestionList questions={subQuestions} />
                            </div>
                        )}
                    </li>
                )
            })}
        </ul>
    );
}