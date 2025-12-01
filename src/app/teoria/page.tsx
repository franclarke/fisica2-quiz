import Link from "next/link";
import { getAllTopics } from "@/lib/data";
import { BookOpen, ChevronRight } from "lucide-react";
import { Topic } from "@/types";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export default function TheoryPage() {
    const topics = getAllTopics();

    return (
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-12 border-b border-border pb-8">
                <h1 className="text-3xl font-bold mb-3 text-foreground">Temas de Estudio</h1>
                <p className="text-muted-foreground text-lg">
                    Selecciona un tema para repasar la teoría.
                </p>
            </div>

            {topics.length === 0 ? (
                <div className="p-12 rounded-2xl border border-dashed border-border text-center bg-muted/50">
                    <div className="w-12 h-12 bg-muted rounded-full flex items-center justify-center mx-auto mb-4">
                        <BookOpen className="w-6 h-6 text-muted-foreground" />
                    </div>
                    <h3 className="text-lg font-semibold text-foreground mb-1">No hay temas disponibles</h3>
                    <p className="text-muted-foreground text-sm max-w-sm mx-auto">
                        Ejecuta el script de procesamiento para cargar el contenido.
                    </p>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {topics.map((topic: Topic) => (
                        <Link
                            key={topic.slug}
                            href={`/teoria/${topic.slug}`}
                            className="block group"
                        >
                            <Card className="h-full transition-all duration-200 hover:shadow-lg hover:-translate-y-1 border-border">
                                <CardHeader>
                                    <div className="flex items-start justify-between mb-2">
                                        <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center text-primary">
                                            <BookOpen className="w-5 h-5" />
                                        </div>
                                        <ChevronRight className="w-5 h-5 text-muted-foreground group-hover:text-primary transition-colors" />
                                    </div>
                                    <CardTitle className="group-hover:text-primary transition-colors">
                                        {topic.title}
                                    </CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-muted-foreground text-sm line-clamp-2">
                                        {topic.description || "Conceptos fundamentales."}
                                    </p>
                                </CardContent>
                            </Card>
                        </Link>
                    ))}
                </div>
            )}
        </div>
    );
}
