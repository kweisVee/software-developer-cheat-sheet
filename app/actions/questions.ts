"use server"

import { db } from "@/src/db";                                 
import { categories, questions } from "@/src/db/schema";
import { redirect } from "next/navigation";                    
                                                                
export async function addQuestion(formData: FormData) {        
    const question = formData.get("question") as string;       
    const answer = formData.get("answer") as string;           
    const categoryIdRaw = formData.get("categoryId") as string;
    const categoryId = Number(categoryIdRaw);                  
    const difficulty = formData.get("difficulty") as string;   
                                                                
    await db.insert(questions).values({ question, answer, categoryId, difficulty });                                     
}                         