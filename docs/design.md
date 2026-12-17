# ReviewPrep design

## Look
Dark theme with a blue accent. Mobile-first: everything must work well on a phone.

- Page background: #202124
- Main panel: #0f172a (rounded 28px, 1px border #1e2a44)
- Rows and cards: #1a2438 (border #2a3957, rounded 16-20px)
- Opened area inside a row: #152036
- Hover on rows: #22304a
- Accent blue (buttons): #4f7cff
- Light blue (small labels, icons, "Prep" in the logo): #8ab4f8
- Text: #e8eaed (headings white, answers #d5dcea, muted text #a9b4c9)
- Font: Inter
- All tappable rows are at least 44px tall. Keyboard focus shows a light blue outline.

## Header (every page)
- Left: logo link to the home page. A small blue rounded square with a book icon, then "ReviewPrep" ("Review" white, "Prep" light blue).
- Right: "Add Question" blue pill button.

## Home page: `/`
- Panel with a small label "Browse by topic" and the heading "Categories".
- One full-width row per category: Behavioral, Backend, Frontend, AI, React, For Managers.
- Each row shows the name, a muted count (for example "7 questions · 3 sub-categories") and a right chevron.
- Clicking a row goes to that category's page. No dropdowns on this page.

## Category page: `/[category]` (for example `/frontend`)
- A "← All categories" link back to the home page.
- Small label "Category", the category name as the heading, and the muted count.
- **Questions** section: the category's own questions. Each is a row with a chevron. Clicking it opens or closes the answer underneath.
- **Sub-categories** section: one row per sub-category (name, question count, chevron). Clicking opens it to show its questions, and each of those opens to show its answer the same way.
- Several dropdowns can be open at once.
- Categories with no sub-categories hide that section.

## Sub-categories on the category page

Sub-categories are the second section on a category page. The page order is: (1) the category's own questions, then (2) the sub-categories. A sub-category does NOT get its own page; it opens in place and the URL stays the same (for example `/frontend`).

**Section**
- A small label "Sub-categories": 13px, semibold, uppercase, letter-spacing 0.08em, color #8ab4f8.
- Under it, one card per sub-category with 10px between cards.
- If the category has no sub-categories, hide the whole section (label included).

**Sub-category card, closed (default)**
- Background #1a2438, 1px border #2a3957, rounded 20px.
- The whole top row is one button, at least 68px tall, padding 16px 24px.
- Left: the sub-category name (20px, semibold, white) with its question count next to it (14px, regular, #a9b4c9, for example "2 questions"). The count uses the singular for 1 ("1 question").
- Right: a down chevron, light blue #8ab4f8, 22px.
- The questions are NOT visible.

**Sub-category card, open (after clicking the row)**
- The chevron rotates 180°.
- A 1px line (#2a3957) separates the row from the content, and the content area has background #152036 with 12px padding.
- Inside are the sub-category's questions, stacked with 8px between them.
- Each question is a smaller version of the question dropdown from "Questions and answers":
  - a card with background #1a2438, 1px border #2a3957, rounded 14px
  - row at least 56px tall, padding 12px 18px, question text 16px medium weight white, down chevron 18px
  - when opened, the answer shows under the question with a 1px #2a3957 line, background #152036, padding 16px 18px, text 15px, line-height 1.6, color #d5dcea
- So a sub-category is a dropdown that contains question dropdowns (two levels).

**Behavior**
- Every sub-category and every question opens and closes on its own. Opening one does not close the others.
- Hover on any row: background #22304a.
- Rows are real buttons that say whether they are expanded.
- On phones the cards stay full width and stacked, and every tappable row is at least 44px tall.

**Data**
- Category: name, its own questions, sub-categories.
- Sub-category: name and a list of questions. The count shown in its row is the length of that list.

## Questions and answers (the dropdown)

Used on the category page, both for a category's own questions and for questions inside a sub-category.

**Closed (default)**
- Each question is a card: background #1a2438, 1px border #2a3957, rounded 16px (14px inside a sub-category).
- The whole top row is one button, at least 64px tall (56px inside a sub-category), with the question text on the left and a down chevron on the right.
- Question text: 17px, medium weight (500), white (16px inside a sub-category).
- Chevron: light blue #8ab4f8, 20px.
- The answer is NOT visible.

**Open (after clicking the row)**
- The chevron rotates 180° (points up).
- The answer appears directly under the question, inside the same card.
- A 1px line (#2a3957) separates the question and the answer.
- Answer area: background #152036, padding 18px 20px, text 16px, line-height 1.6, color #d5dcea (15px inside a sub-category).
- Clicking the row again closes it.

**Behavior**
- Each question opens and closes on its own. Several can be open at the same time.
- Hover on the question row: background #22304a.
- It must work with the keyboard and a screen reader: the row is a real button and it says whether it is expanded.

**Data**
- A question has `text` and `answer` (plain text for now).

## Add Question page: `/add`
- Separate page (not a popup), single column, narrow (max 720px) and centered. Mobile-first.
- Same header (logo only) and a "← All categories" link.
- Same navy panel with the label "New question" and the heading "Add a question".
- Fields, each with a visible label above it:
  - Category: dropdown of all categories.
  - Sub-category (optional): dropdown that changes with the category. First option is "None, this belongs to the category itself".
  - Question: multi-line text box.
  - Answer: larger multi-line text box.
- Field style: background #1a2438, border #2a3957, rounded 14px, 16px text, at least 52px tall. On focus the border turns #4f7cff.
- Buttons: "Save question" (full width on phones, color #3b6af0, white text, pill shape) and a "Cancel" text link back to the home page.
- After saving, show a "Question saved." message in a box with a light blue check icon.
- White text on buttons uses #3b6af0 (not #4f7cff) so it is readable.

**After saving**
- Show a short text message directly above the Save button (not at the top of the page, so it is visible on phones): a light blue check icon and "Question saved." (15px, color #e8eaed).
- Clear the Question and Answer fields so another question can be added right away. Keep the selected Category and Sub-category.
- The message disappears when the person starts typing again or changes a field.
- If a new category was created: "Category "<name>" created. Question saved."
- If the Question or Answer is empty when Save is pressed, do not save. Show an amber warning (icon + text, color #f6c177) in the same spot: "Please fill in the question and the answer." If a new category is being created without a name: "Please enter a name for the new category."

**Creating a new category (on the Add Question page)**
- Under the Category dropdown there is a text button "+ New category" (light blue #8ab4f8, 15px, semibold, at least 44px tall).
- Clicking it replaces the dropdown with a text box labeled "New category" (placeholder "e.g. System Design") and a link "Choose an existing category instead" under it.
- While a new category is being created, the Sub-category dropdown only offers "None" (a new category has no sub-categories yet).
- On save, the new category is created, the question is saved inside it, and the confirmation says: Category "<name>" created. Question saved.
- The new category then shows up in the Category dropdown and on the home page.

## Data shape
- Category: name, its own questions, sub-categories.
- Sub-category: name, its questions.
- Question: text and answer.

## Decisions
- A sub-category does not get its own page for now. If one grows very large, it can get its own route later (for example `/frontend/css`).

## Not designed yet
Add Question form, flashcard/study view, stats.