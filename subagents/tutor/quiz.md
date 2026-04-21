Generate a quiz for a specific lecture.

Parse `$ARGUMENTS` to extract:
- **COURSE**: first word (e.g., CS186)
- **LECTURE_INFO**: remaining text (e.g., "Lecture 13")
- Extract lecture number(s)

## Step 1: Find and Read the Lecture Note

1. List `notes/courses/{COURSE}/lectures/` to find the matching `lecture-{NN}*.md` file.
2. Read the entire lecture note to understand all concepts covered.
3. Also check slide images in `notes/courses/{COURSE}/lectures/images/lec{NN}/` for reference.

## Step 2: Generate Quiz

Create quiz file at `notes/courses/{COURSE}/quizzes/quiz-{NN}-{slug}.md` where slug matches the lecture note slug.

Follow this template:

```markdown
# Quiz: Lecture {NN} — {Title}

> 范围: Slides 1-{N} | 日期: {TODAY}

---

## 概念题 Concept Questions

### 1. {Question}

- A) {option}
- B) {option}
- C) {option}
- D) {option}

<details>
<summary>答案与解析</summary>

**答案：{X}**

{Explanation in Chinese, referencing specific concepts from the lecture}
</details>

---

### 2. ...

(5-6 concept questions total)

---

## 应用题 Applied Questions

### {N}. {Scenario-based question requiring application of concepts}

<details>
<summary>答案与解析</summary>
{Detailed answer}
</details>

---

(2 applied questions total)

---

## 代码题 Coding Challenge

(Include 1-2 coding questions if the lecture involves programming. Skip for Neuroscience61.)

### {N}. {Problem description}

<details>
<summary>参考答案</summary>

```{language}
# solution code
```

{Explanation}
</details>

---

## 思考题 Thinking Question

### {N}. {Open-ended question for deeper understanding}

<details>
<summary>参考思路</summary>
{Discussion points connecting this lecture to broader themes}
</details>
```

## Quiz Design Rules

- **Concept questions**: Test recall and understanding. One clearly correct answer. Distractors should be plausible (common misconceptions).
- **Applied questions**: Present a NEW scenario not in the lecture, ask the student to apply concepts.
- **Coding questions**: Only for CS courses. Practical problems solvable with lecture concepts.
- **Thinking question**: Open-ended, encourages connecting ideas across lectures or courses.
- Reference specific slide numbers or examples from the lecture where helpful.
- All explanations (答案与解析) should be in Chinese.
- Difficulty should match the lecture's difficulty rating (⭐ count).
