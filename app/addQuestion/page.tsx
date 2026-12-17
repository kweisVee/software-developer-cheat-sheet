
import { db } from "@/src/db";
import { categories, questions } from "@/src/db/schema";
import AddQuestionForm from "../components/AddQuestionForm";

export const dynamic = "force-dynamic";

export default async function Questions() {
    const allCategories = await db.select().from(categories);

    return (
        <main className="min-h-screen px-4 md:px-20 py-8" style={{ backgroundColor: "#202124"}}>
            <div className="max-w-[720px] mx-auto border border-[#1e2a44] py-6 px-4 md:px-10 rounded-lg flex flex-col gap-6"
                style={{ backgroundColor: "#0f172a"}}>
                <div>
                    <h5 className="font-semibold text-[13px] tracking-[0.08em] mb-1"
                        style={{ color: "#8ab4f8"}}>NEW QUESTION</h5>
                    <h1 className="text-2xl font-bold text-white">Add a Question</h1>
                    <AddQuestionForm categories={allCategories}/>
                </div>
            </div>
        </main>
    );
}