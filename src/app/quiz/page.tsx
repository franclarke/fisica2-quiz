import Link from "next/link";
import { getAllTopics } from "@/lib/data";
import { BrainCircuit, PlayCircle, ArrowRight } from "lucide-react";
import { Topic } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function QuizPage() {
    const topics = getAllTopics();

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-8">

            {topics.length === 0 ? (
                <div className="p-12 rounded-2xl border border-dashed border-border text-center bg-muted/50">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <BrainCircuit className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">No hay quizzes disponibles</h3>
                    <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                        Ejecuta el script de procesamiento para cargar el contenido.
                    </p>
                </div>
            ) : (
                <div className="space-y-8">
                    {/* Quiz General Card */}
                    <Link href="/quiz/general" className="block group">
                        <Card className="bg-gradient-to-r from-violet-600/10 to-indigo-600/10 border-violet-500/20 hover:border-violet-500/40 transition-all duration-300 hover:shadow-lg hover:-translate-y-1">
                            <CardContent className="p-8 flex flex-col sm:flex-row items-center gap-6">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-violet-500 to-indigo-600 flex items-center justify-center shadow-lg shadow-violet-500/20 group-hover:scale-110 transition-transform duration-300">
                                    <BrainCircuit className="w-8 h-8 text-white" />
                                </div>
                                <div className="flex-1 text-center sm:text-left">
                                    <h3 className="text-2xl font-bold text-foreground mb-2 group-hover:text-violet-400 transition-colors">
                                        Quiz General
                                    </h3>
                                    <p className="text-muted-foreground text-lg mb-4 sm:mb-0">
                                        Desafía tus conocimientos con preguntas aleatorias de todos los temas.
                                    </p>
                                </div>
                                <Button size="lg" className="bg-violet-600 hover:bg-violet-700 text-white shadow-lg shadow-violet-500/25 group-hover:shadow-violet-500/40 transition-all">
                                    Comenzar Ahora <ArrowRight className="w-5 h-5 ml-2" />
                                </Button>
                            </CardContent>
                        </Card>
                    </Link>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {topics.map((topic: Topic) => (
                            <Link
                                key={topic.slug}
                                href={`/quiz/${topic.slug}`}
                                className="block group"
                            >
                                <Card className="h-full transition-all duration-200 hover:shadow-lg hover:-translate-y-1 border-border">
                                    <CardHeader>
                                        <div className="flex items-start justify-between mb-2">
                                            <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                                <BrainCircuit className="w-5 h-5" />
                                            </div>
                                            <PlayCircle className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                        </div>
                                        <CardTitle className="group-hover:text-primary transition-colors">
                                            {topic.title}
                                        </CardTitle>
                                    </CardHeader>
                                    <CardContent>
                                        <p className="text-muted-foreground text-sm mb-4">
                                            Preguntas de opción múltiple.
                                        </p>
                                        <div className="inline-flex items-center text-sm font-medium text-primary">
                                            Comenzar <ArrowRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                                        </div>
                                    </CardContent>
                                </Card>
                            </Link>
                        ))}
                    </div>
                </div>
            )}
        </div>
    );
}
