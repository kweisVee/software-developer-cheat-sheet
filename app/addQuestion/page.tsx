
import { db } from "@/src/db";
import { categories, questions } from "@/src/db/schema";
import Link from "next/link";
export const dynamic = "force-dynamic";

export default async function Questions() {
    const allCategories = await db.select().from(categories);

    async function addQuestion(formData: FormData) {
        "use server"
        const question = formData.get("question") as string; 
        const answer = formData.get("answer") as string;
        const categoryIdRaw = formData.get("categoryId") as string;
        const categoryId = Number(categoryIdRaw);
        const difficulty = formData.get("difficulty") as string;

        await db.insert(questions).values({
            question, answer, categoryId, difficulty
        });
    }

    return (
        <main className="min-h-screen px-4 md:px-20 py-8" style={{ backgroundColor: "#202124"}}>
            <div className="max-w-[720px] mx-auto border border-[#1e2a44] py-6 px-4 md:px-10 rounded-lg flex flex-col gap-6"
                style={{ backgroundColor: "#0f172a"}}>
                <div>
                    <h5 className="font-semibold text-[13px] tracking-[0.08em] mb-1"
                        style={{ color: "#8ab4f8"}}>NEW QUESTION</h5>
                    <h1 className="text-2xl font-bold text-white">Add a Question</h1>
                </div>
                <form action={addQuestion} className="flex flex-col gap-5" style={{ color: "white"}}>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="question-category-select" className="font-medium"> Category</label>
                        <select id="question-category-select" name="categoryId" required
                            className="rounded-[14px] px-4 py-3 text-[16px] text-white"
                            style={{ backgroundColor: "#1a2438", border: "1px solid #2a3957"}}>{ allCategories.map((category => (
                                <option key={category.id} value={category.id}>{category.name}</option>
                            )))}</select>
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="question" className="font-medium">Question: </label>
                        <textarea id="question" name="question" required rows={3}
                            className="rounded-[14px] px-4 py-3 text-[16px]"
                            style={{ backgroundColor: "#1a2438", border: "1px solid #2a3957"}} />
                    </div>
                    <div className="flex flex-col gap-1">
                        <label htmlFor="answer" className="text-white font-medium">Answer</label>
                        <textarea id="answer" name="answer" rows={6}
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
                    <div>
                        <button type="submit" className="w-full md:w-auto rounded-full px-6 py-3 text-white font-bold"
                            style={{ backgroundColor: "#3b6af0"}}>Save Question</button>
                    </div>
                    <div>
                        <Link href="/" className="rounded-full px-6 py-3" style={{ color: "#8ab4f8" }}>Cancel</Link>
                    </div>
                </form>
            </div>
        </main>
    );
}