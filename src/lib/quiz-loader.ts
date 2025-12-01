import fs from 'fs';
import path from 'path';
import { Quiz } from '@/types';

const QUIZZES_DIR = path.join(process.cwd(), 'src/content/quizzes');

export function getAllQuizzes(): Quiz[] {
    if (!fs.existsSync(QUIZZES_DIR)) return [];

    const fileNames = fs.readdirSync(QUIZZES_DIR);
    const quizzes = fileNames
        .filter((fileName) => fileName.endsWith('.json'))
        .map((fileName) => {
            const fullPath = path.join(QUIZZES_DIR, fileName);
            const fileContents = fs.readFileSync(fullPath, 'utf8');
            try {
                return JSON.parse(fileContents) as Quiz;
            } catch (error) {
                console.error(`Error parsing quiz file ${fileName}:`, error);
                return null;
            }
        })
        .filter((quiz): quiz is Quiz => quiz !== null);

    return quizzes;
}
