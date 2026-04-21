Add a new course to the learning system.

Parse `$ARGUMENTS` to extract:
- **COURSE_ID**: first word (e.g., CS170)
- **COURSE_NAME**: quoted string (e.g., "Efficient Algorithms")
- **COLOR**: optional hex color (default: #6366f1)
- **ICON**: optional emoji (default: 📚)

## Step 1: Create Directory Structure

Create these directories and files under `notes/courses/{COURSE_ID}/`:

```
notes/courses/{COURSE_ID}/
├── README.md
├── materials/
│   ├── slides/
│   │   └── index.md
│   ├── transcripts/
│   └── readings/
├── lectures/
│   └── images/
├── code/
│   ├── examples/
│   └── exercises/
└── quizzes/
```

## Step 2: Create README.md

```markdown
# {COURSE_ID}: {COURSE_NAME}

> (read university/semester from notes/_config/profile.md)

## 课程信息 Course Info

| 项目 | 内容 |
|------|------|
| **难度** | TBD |
| **前置** | TBD |

## 学习目标 Learning Objectives

- [ ] TBD

## 课程大纲 Syllabus

| # | 主题 Topic | 状态 |
|---|-----------|------|
| 1 | TBD | 待学习 |
```

## Step 3: Create materials/slides/index.md

```markdown
# {COURSE_ID} - Slides Index

## Lectures

(No lectures yet)
```

## Step 4: Confirm

Report what was created and remind the user to:
- Add slides PDFs to `notes/courses/{COURSE_ID}/materials/slides/`
- Add transcripts to `notes/courses/{COURSE_ID}/materials/transcripts/`
- Use `/note {COURSE_ID} Lecture 1` to start generating notes
