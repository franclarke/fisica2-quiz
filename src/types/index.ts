export interface Topic {
    slug: string;
    title: string;
    description?: string;
}

export interface Question {
    id: string;
    text: string;
    options: string[];
    correctAnswer: number; // Index of the correct option (0-3)
    explanation?: string;
}

export interface Quiz {
    title: string;
    topicSlug: string;
    questions: Question[];
}

export interface TheorySection {
    slug: string;
    title: string;
    content: string; // HTML or Markdown content
}
