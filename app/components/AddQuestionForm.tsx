"use client"

import Link from "next/link";
import { addQuestion } from "../actions/questions";
import { Check } from "lucide-react";
import { useState, useEffect } from "react";


type Category = {
    id: number;
    name: string;
}

export default function AddQuestionForm({ categories } : {categories : Category[]}) {
    const [questionSaved, setQuestionSaved] = useState<boolean>(false);
    const [questionValue, setQuestionValue] = useState("");
    const [answerValue, setAnswerValue] = useState("");

    useEffect(() => {                                              
        if (questionSaved) {
            const timer = setTimeout(() => {                       
                setQuestionSaved(false);
            }, 5000);                                              
            return () => clearTimeout(timer);                      
        }                                                          
    }, [questionSaved]); 
    
    return (
        <form className="flex flex-col gap-5" style={{ color: "white"}}
            onSubmit={async (e) => {
                e.preventDefault();                                        
                const formData = new FormData(e.currentTarget);            
                await addQuestion(formData);
                setQuestionValue("");
                setAnswerValue("");
                setQuestionSaved(true);
            }} >
            <div className="flex flex-col gap-1">
                <label htmlFor="question-category-select" className="font-medium"> Category</label>
                <select id="question-category-select" name="categoryId" required
                    className="rounded-[14px] px-4 py-3 text-[16px] text-white"
                    style={{ backgroundColor: "#1a2438", border: "1px solid #2a3957"}}>{ categories.map((category => (
                        <option key={category.id} value={category.id}>{category.name}</option>
                    )))}</select>
            </div>
            <div className="flex flex-col gap-1">
                <label htmlFor="question" className="font-medium">Question: </label>
                <textarea id="question" name="question" required rows={3}
                    value={questionValue}
                    onChange={(e) => setQuestionValue(e.target.value)}
                    className="rounded-[14px] px-4 py-3 text-[16px]"
                    style={{ backgroundColor: "#1a2438", border: "1px solid #2a3957"}} />
            </div>
            <div className="flex flex-col gap-1">
                <label htmlFor="answer" className="text-white font-medium">Answer</label>
                <textarea id="answer" name="answer" rows={6}
                    value={answerValue}
                    onChange={(e) => setAnswerValue(e.target.value)}
                    className="rounded-[14px] px-4 py-3 text-[16px]"
                    style={{ backgroundColor : "#1a2438", border: "1px solid #2a3957"}}/>
            </div>
            <div className="flex flex-col gap-1">
                <label htmlFor="difficulty-select" className="text-white font-medium">Difficulty: </label>
                <select id="difficulty-select" name="difficulty" required
                    className="rounded-[14px] px-4 py-3 text-[16px] text-white"
                    style={{ backgroundColor: "#1a2438", border: "1px solid #2a3957" }}>
                    <option value="">Select difficulty</option>
                    <option value="easy">Easy</option>
                    <option value="medium">Medium</option>
                    <option value="hard">Hard</option>
                </select>
            </div>
            <div
                role="status"
                className={`flex items-center gap-2.5 text-[15px] leading-snug text-[#e8eaed] transition-opacity duration-500 ${questionSaved ? "opacity-100" : "opacity-0"}`}
            >
                <Check size={20} strokeWidth={2.25} className="shrink-0 text-[#8ab4f8]" aria-hidden="true" />
                <span>Question saved.</span>
            </div>
            <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                    type="submit"
                    className="min-h-[52px] flex-1 basis-[220px] cursor-pointer rounded-[10px] bg-[#3b6af0] px-6 text-base font-semibold text-white transition-colors hover:bg-[#2f5be0] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8ab4f8]"
                >
                    Save question
                </button>
                <Link
                    href="/"
                    className="inline-flex min-h-[52px] items-center justify-center px-5 text-base font-medium text-[#a9b4c9] transition-colors hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#8ab4f8]"
                >
                    Cancel
                </Link>
            </div>
        </form>
    )
}