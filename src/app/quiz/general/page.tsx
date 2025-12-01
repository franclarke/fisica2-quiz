import { getAllQuizzes } from "@/lib/quiz-loader";
import { GeneralQuizClient } from "@/components/quiz/GeneralQuizClient";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export const metadata = {
    title: "Quiz General | Física II",
    description: "Pon a prueba tus conocimientos con preguntas de todos los temas.",
};

export default function GeneralQuizPage() {
    const quizzes = getAllQuizzes();

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            <div className="mb-8">
                <Link
                    href="/quiz"
                    className="inline-flex items-center text-slate-400 hover:text-white transition-colors"
                >
                    <ArrowLeft className="w-4 h-4 mr-2" />
                    Volver a Quizzes
                </Link>
            </div>

            <GeneralQuizClient quizzes={quizzes} />
        </div>
    );
}
