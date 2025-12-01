import { getQuizBySlug, getAllTopics } from "@/lib/data";
import { QuizRunner } from "@/components/quiz/QuizRunner";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export async function generateStaticParams() {
    const topics = getAllTopics();
    return topics.map((topic) => ({
        slug: topic.slug,
    }));
}

export default async function QuizDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const quiz = getQuizBySlug(slug);

    if (!quiz) {
        notFound();
    }

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
            <div className="mb-8">
                <Link
                    href="/quiz"
                    className="inline-flex items-center text-slate-400 hover:text-white mb-4 transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Volver a Quizzes
                </Link>
                <h1 className="text-3xl font-bold text-white">
                    Quiz: <span className="text-neon-purple">{quiz.title}</span>
                </h1>
            </div>

            <QuizRunner quiz={quiz} />
        </div>
    );
}
