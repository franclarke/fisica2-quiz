import fs from 'fs';
import path from 'path';
import matter from 'gray-matter';
import { remark } from 'remark';
import remarkMath from 'remark-math';
import remarkRehype from 'remark-rehype';
import rehypeKatex from 'rehype-katex';
import rehypeStringify from 'rehype-stringify';
import { Topic, Quiz, TheorySection } from '@/types';

const TOPICS_DIR = path.join(process.cwd(), 'src/content/topics');
const QUIZZES_DIR = path.join(process.cwd(), 'src/content/quizzes');

export function getAllTopics(): Topic[] {
    if (!fs.existsSync(TOPICS_DIR)) return [];

    const fileNames = fs.readdirSync(TOPICS_DIR);
    const topics = fileNames.map((fileName) => {
        const fullPath = path.join(TOPICS_DIR, fileName);
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const { data } = matter(fileContents);

        return {
            slug: data.slug,
            title: data.title,
            description: data.description || '',
        };
    });

    return topics.sort((a, b) => a.title.localeCompare(b.title));
}

export async function getTheoryBySlug(slug: string): Promise<TheorySection | null> {
    const fullPath = path.join(TOPICS_DIR, `${slug}.md`);
    if (!fs.existsSync(fullPath)) return null;

    const fileContents = fs.readFileSync(fullPath, 'utf8');
    const { data, content } = matter(fileContents);

    const processedContent = await remark()
        .use(remarkMath)
        .use(remarkRehype)
        .use(rehypeKatex)
        .use(rehypeStringify)
        .process(content);

    const contentHtml = processedContent.toString();

    return {
        slug: data.slug,
        title: data.title,
        content: contentHtml,
    };
}

export function getQuizBySlug(slug: string): Quiz | null {
    const fullPath = path.join(QUIZZES_DIR, `${slug}.json`);
    console.log(`[getQuizBySlug] Looking for quiz at: ${fullPath}`);

    if (!fs.existsSync(fullPath)) {
        console.log(`[getQuizBySlug] File not found: ${fullPath}`);
        return null;
    }

    try {
        const fileContents = fs.readFileSync(fullPath, 'utf8');
        const quizData = JSON.parse(fileContents);
        return quizData as Quiz;
    } catch (error) {
        console.error(`[getQuizBySlug] Error reading/parsing quiz file: ${fullPath}`, error);
        return null;
    }
}
