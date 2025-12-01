import { getTheoryBySlug, getAllTopics } from "@/lib/data";
import Link from "next/link";
import { ArrowLeft, ChevronLeft, ChevronRight } from "lucide-react";
import { notFound } from "next/navigation";

export async function generateStaticParams() {
    const topics = getAllTopics();
    return topics.map((topic) => ({
        slug: topic.slug,
    }));
}

export default async function TheoryDetailPage({ params }: { params: Promise<{ slug: string }> }) {
    const { slug } = await params;
    const theory = await getTheoryBySlug(slug);

    if (!theory) {
        notFound();
    }

    const topics = getAllTopics();
    const currentIndex = topics.findIndex((t) => t.slug === slug);
    const prevTopic = currentIndex > 0 ? topics[currentIndex - 1] : null;
    const nextTopic = currentIndex < topics.length - 1 ? topics[currentIndex + 1] : null;

    return (
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-12 relative">
            <Link
                href="/teoria"
                className="inline-flex items-center text-slate-500 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white mb-8 transition-colors text-sm font-medium"
            >
                <ArrowLeft className="w-4 h-4 mr-2" />
                Volver a Temas
            </Link>

            <article className="prose prose-slate dark:prose-invert max-w-none">
                <h1 className="text-3xl sm:text-4xl font-bold mb-8 text-slate-900 dark:text-white not-prose">
                    {theory.title}
                </h1>

                <div
                    className="bg-white dark:bg-slate-950 p-8 rounded-2xl border border-slate-200 dark:border-slate-800 shadow-sm"
                    dangerouslySetInnerHTML={{ __html: theory.content }}
                />
            </article>

            {/* Floating Navigation Buttons */}
            <div className="fixed top-1/2 -translate-y-1/2 left-4 z-50 hidden xl:block">
                {prevTopic && (
                    <Link
                        href={`/teoria/${prevTopic.slug}`}
                        className="w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg text-slate-600 dark:text-slate-300 hover:scale-110 hover:border-indigo-500 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 group"
                        title={`Anterior: ${prevTopic.title}`}
                    >
                        <ChevronLeft className="w-6 h-6" />
                    </Link>
                )}
            </div>

            <div className="fixed top-1/2 -translate-y-1/2 right-4 z-50 hidden xl:block">
                {nextTopic && (
                    <Link
                        href={`/teoria/${nextTopic.slug}`}
                        className="w-12 h-12 flex items-center justify-center rounded-full bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 shadow-lg text-slate-600 dark:text-slate-300 hover:scale-110 hover:border-indigo-500 dark:hover:border-indigo-500 hover:text-indigo-600 dark:hover:text-indigo-400 transition-all duration-200 group"
                        title={`Siguiente: ${nextTopic.title}`}
                    >
                        <ChevronRight className="w-6 h-6" />
                    </Link>
                )}
            </div>

            {/* Mobile Navigation (Bottom) */}
            <div className="mt-12 flex justify-between items-center xl:hidden">
                {prevTopic ? (
                    <Link
                        href={`/teoria/${prevTopic.slug}`}
                        className="flex items-center px-4 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors"
                    >
                        <ChevronLeft className="w-4 h-4 mr-2" />
                        Anterior
                    </Link>
                ) : <div />}

                {nextTopic && (
                    <Link
                        href={`/teoria/${nextTopic.slug}`}
                        className="flex items-center px-4 py-2 rounded-lg bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 text-sm font-medium text-slate-700 dark:text-slate-200 hover:border-indigo-500 dark:hover:border-indigo-500 transition-colors"
                    >
                        Siguiente
                        <ChevronRight className="w-4 h-4 ml-2" />
                    </Link>
                )}
            </div>
        </div>
    );
}
