const fs = require('fs');
const path = require('path');
const matter = require('gray-matter');

const DATABASE_FILE = path.join(process.cwd(), 'database.md');
const OUTPUT_DIR_TOPICS = path.join(process.cwd(), 'src/content/topics');
const OUTPUT_DIR_QUIZZES = path.join(process.cwd(), 'src/content/quizzes');

// Ensure output directories exist
if (!fs.existsSync(OUTPUT_DIR_TOPICS)) fs.mkdirSync(OUTPUT_DIR_TOPICS, { recursive: true });
if (!fs.existsSync(OUTPUT_DIR_QUIZZES)) fs.mkdirSync(OUTPUT_DIR_QUIZZES, { recursive: true });

function slugify(text) {
    return text.toString().toLowerCase()
        .replace(/\s+/g, '-')           // Replace spaces with -
        .replace(/[^\w\-]+/g, '')       // Remove all non-word chars
        .replace(/\-\-+/g, '-')         // Replace multiple - with single -
        .replace(/^-+/, '')             // Trim - from start of text
        .replace(/-+$/, '');            // Trim - from end of text
}

function parseQuestions(questionsText) {
    const questions = [];
    // Split by "### " to find individual questions
    const parts = questionsText.split('### ').filter(p => p.trim());

    parts.forEach((part, index) => {
        const lines = part.trim().split('\n');
        const title = lines[0].trim();
        const options = [];
        let correctAnswerIndex = -1;

        // Parse options starting with "- [ ]" or "- [x]"
        let optionIndex = 0;
        for (let i = 1; i < lines.length; i++) {
            const line = lines[i].trim();
            if (line.startsWith('- [')) {
                const isCorrect = line.includes('[x]') || line.includes('[X]');
                const text = line.replace(/- \[[xX ]\]/, '').trim();
                options.push(text);
                if (isCorrect) correctAnswerIndex = optionIndex;
                optionIndex++;
            }
        }

        if (options.length > 0) {
            questions.push({
                id: `q-${Date.now()}-${index}`,
                text: title,
                options,
                correctAnswer: correctAnswerIndex
            });
        }
    });

    return questions;
}

function main() {
    if (!fs.existsSync(DATABASE_FILE)) {
        console.error('❌ Error: database.md not found in the root directory.');
        console.log('Please create database.md with the content before running this script.');
        return;
    }

    const fileContent = fs.readFileSync(DATABASE_FILE, 'utf8');

    // Split by H1 headers (# )
    // We use a regex to look for # Title but keep the delimiter
    const topics = fileContent.split(/^# /m).filter(t => t.trim());

    topics.forEach(topicBlock => {
        const lines = topicBlock.trim().split('\n');
        const title = lines[0].trim();
        const slug = slugify(title);

        if (!title) return;

        console.log(`Processing Topic: ${title}...`);

        // Split into Theory and Questions
        // Assuming structure: 
        // # Title
        // ## Teoria
        // ...
        // ## Preguntas
        // ...

        const theoryMatch = topicBlock.match(/## Teoria([\s\S]*?)(?=## Preguntas|$)/i);
        const questionsMatch = topicBlock.match(/## Preguntas([\s\S]*?)$/i);

        const theoryContent = theoryMatch ? theoryMatch[1].trim() : '';
        const questionsContent = questionsMatch ? questionsMatch[1].trim() : '';

        // 1. Save Theory (Markdown)
        const theoryFrontmatter = `---
title: "${title}"
slug: "${slug}"
---

${theoryContent}
`;
        fs.writeFileSync(path.join(OUTPUT_DIR_TOPICS, `${slug}.md`), theoryFrontmatter);

        // 2. Save Quiz (JSON)
        const questions = parseQuestions(questionsContent);
        const quizData = {
            title: `Quiz de ${title}`,
            topicSlug: slug,
            questions
        };
        fs.writeFileSync(path.join(OUTPUT_DIR_QUIZZES, `${slug}.json`), JSON.stringify(quizData, null, 2));
    });

    console.log('✅ Processing complete!');
    console.log(`- Topics saved to: ${OUTPUT_DIR_TOPICS}`);
    console.log(`- Quizzes saved to: ${OUTPUT_DIR_QUIZZES}`);
}

main();
