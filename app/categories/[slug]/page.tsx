
import { eq, inArray } from "drizzle-orm";
import { db } from "@/src/db";
import { categories, questions } from "@/src/db/schema";
import Link from "next/link";  
import { ChevronLeft } from "lucide-react";
import { sectionLabel, sectionBody } from "@/app/components/styles";
import QuestionList from "@/app/components/QuestionList";
import SubcategoryList from "@/app/components/SubcategoryList";

export default async function CategoryPage({ params } : {params: Promise<{slug : string}>}) {
    const { slug } = await params;
    const categoryResult = await db.select().from(categories).where(eq(categories.slug, slug));
    
    if (!categoryResult[0]) {                                                 
        return (
            <main><p>Category not found.</p></main> 
        )                       
    }    
    
    const categoryId = categoryResult[0].id;
    const allQuestions = await db.select().from(questions).where(eq(questions.categoryId, categoryId));
    const allCategories = await db.select().from(categories).where(eq(categories.parentId, categoryId));
    const subcategoryIds = allCategories.map(c => c.id);
    const subcategoryQuestions = subcategoryIds.length > 0
      ? await db.select().from(questions).where(inArray(questions.categoryId, subcategoryIds)) : [];
    return (
        // <main className="max-w-2xl mx-auto px-4 py-8">
        <main className="min-h-screen px-4 md:px-20" style={{ backgroundColor: "#202124" }}>
            <Link href="/" className="mb-4 block">
                <div className="flex items-center text-[#a9b4c9] text-sm font-semibold">
                <ChevronLeft size={22} strokeWidth={2.25} className="text-[#A9B4C9]" aria-hidden="true"/> 
                All Categories 
                </div>
            </Link>
            <div className="home-body border border-[#1e2a44] py-6 px-4 md:px-10 rounded-lg flex flex-col gap-9" style={{color: "#8ab4f8", backgroundColor: "#0f172a"}}>
                <div className="categories-header flex justify-between">
                    <div className="ccategories-header flex flex-col gap-2">
                        <h5 className="font-bold text-[13px]" style={{color: "#8ab4f8"}}>CATEGORY</h5>
                        <h1 className="text-2xl md:text-3xl font-bold text-white">{categoryResult[0].name}</h1>
                        <span className="text-sm" style={{color: "#a9b4c9"}}>{allQuestions.filter(q => q.categoryId === categoryId).length} questions{" · "}{allCategories.filter(c => c.parentId === categoryId).length} sub-categories</span>
                    </div>
                    <div className="categories-header-right self-center">
                        <Link href={`/addQuestion`} 
                        className="px-4 py-2 rounded-md text-white font-bold" 
                        style={{ backgroundColor: "#4f7cff" }}> 
                        + Add Question
                        </Link>
                    </div>
                </div>
                <div className={`questions-body ${sectionBody}`}>
                    <h4 className={sectionLabel}>QUESTIONS</h4>
                    <div>
                        <QuestionList questions={allQuestions} />
                    </div>
                </div>
                {allCategories.length > 0 && (
                    <div className={`subcategory-body ${sectionBody}`}>
                        <h4 className={sectionLabel}>SUB-CATEGORIES</h4>
                        <SubcategoryList subcategories={allCategories} questions={subcategoryQuestions} />
                    </div>
                )}
            </div>
        </main>
    )
};