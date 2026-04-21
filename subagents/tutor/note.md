Generate a complete lecture note from slides PDF and optional transcript.

Parse `$ARGUMENTS` to extract:
- **COURSE**: first word (e.g., CS186, CS164, Neuroscience61)
- **LECTURE_INFO**: remaining text (e.g., "Lecture 14", "Lecture 12-13")
- Extract lecture number(s) from LECTURE_INFO (single like "14" or range like "12-13")

## Step 1: Locate Materials

1. List files in `notes/courses/{COURSE}/materials/slides/` to find the matching PDF. Slide filenames vary by course — match by lecture number substring.
2. List files in `notes/courses/{COURSE}/materials/transcripts/` (if it exists) to find a matching transcript (.txt or .json).
3. If no slides PDF is found, ask the user to provide the file path.

## Step 2: Convert Slides to PNGs

1. Determine image output directory name:
   - Single lecture (e.g., 14): `lec14`
   - Range (e.g., 12-13): `lec12-13`
2. Create directory: `notes/courses/{COURSE}/lectures/images/{lecXX}/`
3. Convert using PyMuPDF with 2-digit zero-padded filenames:

```python
import fitz
doc = fitz.open("path/to/slides.pdf")
for i, page in enumerate(doc):
    pix = page.get_pixmap(matrix=fitz.Matrix(2, 2))
    pix.save(f"{output_dir}/slide-{i+1:02d}.png")
```

4. Note the total slide count for later reference.

## Step 3: Read and Analyze Content

1. Read the slides PDF to understand all content (view each slide image).
2. If a transcript exists, read it to understand the professor's explanations and emphasis.
3. Group slides into logical concept sections (typically 3-8 slides per concept).

## Step 4: Generate Lecture Note

Create the note file at `notes/courses/{COURSE}/lectures/lecture-{NN}-{slug}.md` where:
- NN = zero-padded lecture number (e.g., 14)
- For ranges: `lecture-{NN}-{MM}-{slug}.md` (e.g., lecture-12-13-something.md)
- slug = kebab-case topic name derived from the slides title

Follow this EXACT template:

```markdown
# Lecture {N}: {Title}

> 日期: {TODAY's date YYYY-MM-DD} | 难度: ⭐⭐⭐ | 状态: 学习中

## 概要 Summary
One-sentence overview of the lecture content.

## 核心知识点 Key Concepts

### 1. {Chinese Name} / {English Name}

> 📑 **Slides X-Y**
> ![Slide X](images/{lecXX}/slide-XX.png)
> ![Slide Y](images/{lecXX}/slide-YY.png)

**中文解释**：
Plain-language Chinese explanation (thorough).

**English**：
Concise English explanation.

**例子 Example**：
Concrete example or analogy.

**代码示例 Code**：(if applicable)
```code
# runnable snippet
```

**关联知识点**：`[[Concept1]]` `[[Concept2]]`

---

### 2. {Next concept}...

## 重点难点 Key Takeaways
- Key point 1
- Key point 2
- 难点：...

## 问题与疑惑 Questions
- [ ] Question 1
- [ ] Question 2

---

<details>
<summary>📎 完整 Slides 参考 / Full Slides Reference</summary>

![Slide 1](images/{lecXX}/slide-01.png)
![Slide 2](images/{lecXX}/slide-02.png)
... (ALL slides listed here)

</details>
```

## Key Rules

- Embed 2-4 most relevant slide images per concept section (not all slides)
- Include ALL slides in the collapsed reference section at the bottom
- Use `[[ConceptName]]` links in 关联知识点 to connect to concepts in OTHER lectures
- Chinese explanations should be thorough; English should be concise
- Follow the professor's teaching order from transcript when available
- Difficulty: ⭐⭐ (basic), ⭐⭐⭐ (moderate), ⭐⭐⭐⭐ (hard), ⭐⭐⭐⭐⭐ (very hard)
- After generating the note, remind the user to run `/build` to update the website
