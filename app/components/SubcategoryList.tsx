"use client";

import { useState } from "react";
import QuestionList from "./QuestionList";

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
                    <li key={sub.id}>
                        <button onClick={() => setOpenId(openId === sub.id ? null : sub.id)}>
                            {sub.name}
                        </button>
                        {openId === sub.id && <QuestionList questions={subQuestions}/>}
                    </li>
                )
            })}
        </ul>
    );
}