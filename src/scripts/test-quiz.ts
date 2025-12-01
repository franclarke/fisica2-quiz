
import { getQuizBySlug } from '../lib/data';
import path from 'path';

console.log('Current working directory:', process.cwd());

const slug = 'circuitos-electricos';
console.log(`Testing loading quiz for slug: ${slug}`);

const quiz = getQuizBySlug(slug);

if (quiz) {
    console.log('SUCCESS: Quiz loaded successfully.');
    console.log('Title:', quiz.title);
    console.log('Number of questions:', quiz.questions.length);
} else {
    console.error('FAILURE: Quiz not found.');
}
