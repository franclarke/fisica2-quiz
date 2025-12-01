"use client";

import { useState } from "react";
import { Question, Quiz } from "@/types";
import { CheckCircle, XCircle, RefreshCw, ArrowRight, Trophy, BrainCircuit, Sparkles } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";

interface QuizRunnerProps {
    quiz: Quiz;
}

export function QuizRunner({ quiz }: QuizRunnerProps) {
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
    const [isFinished, setIsFinished] = useState(false);

    // AI State
    const [hint, setHint] = useState<string | null>(null);
    const [explanation, setExplanation] = useState<string | null>(null);
    const [isLoadingHint, setIsLoadingHint] = useState(false);
    const [isLoadingExplanation, setIsLoadingExplanation] = useState(false);

    const currentQuestion = quiz.questions[currentQuestionIndex];
    const totalQuestions = quiz.questions.length;
    const progress = ((currentQuestionIndex + 1) / totalQuestions) * 100;

    const [hasSubmitted, setHasSubmitted] = useState(false);

    const handleOptionSelect = (optionIndex: number) => {
        if (hasSubmitted || isFinished) return;
        setSelectedAnswers((prev) => ({
            ...prev,
            [currentQuestionIndex]: optionIndex,
        }));
    };

    const handleSubmit = () => {
        if (selectedAnswers[currentQuestionIndex] === undefined) return;
        setHasSubmitted(true);
    };

    const handleExplain = async () => {
        setIsLoadingExplanation(true);
        const isCorrect = selectedAnswers[currentQuestionIndex] === currentQuestion.correctAnswer;

        try {
            const response = await fetch('/api/quiz/assist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'explanation',
                    question: currentQuestion.text,
                    options: currentQuestion.options,
                    correctAnswer: currentQuestion.correctAnswer,
                    selectedAnswer: selectedAnswers[currentQuestionIndex],
                    mode: isCorrect ? 'brief' : 'detailed'
                }),
            });

            if (response.ok) {
                const reader = response.body?.getReader();
                const decoder = new TextDecoder();
                let explanationText = '';

                if (reader) {
                    while (true) {
                        const { done, value } = await reader.read();
                        if (done) break;
                        explanationText += decoder.decode(value, { stream: true });
                        setExplanation(explanationText);
                    }
                }
            } else {
                setExplanation("No se pudo generar la explicación. Verifica que la API Key de Google esté configurada correctamente.");
            }
        } catch (error) {
            console.error("Error getting explanation:", error);
            setExplanation("Hubo un error al conectar con el tutor virtual. Intenta de nuevo.");
        } finally {
            setIsLoadingExplanation(false);
        }
    };

    const handleGetHint = async () => {
        setIsLoadingHint(true);
        setHint(""); // Clear previous hint to show typing effect if desired, or just replace
        try {
            const response = await fetch('/api/quiz/assist', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    type: 'hint',
                    question: currentQuestion.text,
                    options: currentQuestion.options,
                    correctAnswer: currentQuestion.correctAnswer,
                }),
            });

            if (response.ok) {
                const reader = response.body?.getReader();
                const decoder = new TextDecoder();
                let hintText = '';

                if (reader) {
                    while (true) {
                        const { done, value } = await reader.read();
                        if (done) break;
                        hintText += decoder.decode(value, { stream: true });
                        setHint(hintText);
                    }
                }
            } else {
                setHint("No se pudo generar la pista. Verifica la configuración de la IA.");
            }
        } catch (error) {
            console.error("Error getting hint:", error);
            setHint("Error al obtener la pista. Intenta de nuevo.");
        } finally {
            setIsLoadingHint(false);
        }
    };

    const handleNext = () => {
        if (currentQuestionIndex < totalQuestions - 1) {
            setCurrentQuestionIndex((prev) => prev + 1);
            setHasSubmitted(false);
            setExplanation(null);
            setHint(null);
        } else {
            setIsFinished(true);
        }
    };

    const calculateScore = () => {
        let correct = 0;
        quiz.questions.forEach((q, index) => {
            if (selectedAnswers[index] === q.correctAnswer) {
                correct++;
            }
        });
        return correct;
    };

    const resetQuiz = () => {
        setCurrentQuestionIndex(0);
        setSelectedAnswers({});
        setIsFinished(false);
        setHasSubmitted(false);
        setHint(null);
        setExplanation(null);
    };

    if (isFinished) {
        const score = calculateScore();
        const percentage = Math.round((score / totalQuestions) * 100);

        return (
            <Card className="max-w-2xl mx-auto text-center animate-in fade-in zoom-in-95 duration-500 border-border">
                <CardContent className="pt-8 pb-8">
                    <div className="w-16 h-16 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Trophy className="w-8 h-8 text-yellow-500" />
                    </div>

                    <h2 className="text-2xl font-bold mb-2 text-foreground">¡Quiz Completado!</h2>
                    <p className="text-muted-foreground mb-8">Resultados de {quiz.title}</p>

                    <div className="text-5xl font-bold text-foreground mb-4">
                        {percentage}%
                    </div>
                    <p className="text-lg text-muted-foreground mb-8">
                        Acertaste {score} de {totalQuestions} preguntas
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center">
                        <Button variant="outline" onClick={resetQuiz} className="gap-2">
                            <RefreshCw className="w-4 h-4" />
                            Intentar de nuevo
                        </Button>
                        <Button asChild className="gap-2">
                            <Link href="/quiz">
                                Volver a Quizzes
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        );
    }

    return (
        <div className="max-w-3xl mx-auto">
            {/* Progress Bar */}
            {/* Progress Bar & Score */}
            <div className="mb-6">
                <div className="flex justify-between items-end text-sm text-muted-foreground mb-2">
                    <div className="flex flex-col">
                        <span className="font-medium text-foreground">Pregunta {currentQuestionIndex + 1} de {totalQuestions}</span>
                        <div className="flex gap-3 mt-1">
                            <span className="text-xs">Aciertos: <span className="text-green-600 font-bold">{calculateScore()}</span></span>
                            <span className="text-xs">Precisión: <span className="text-blue-600 font-bold">{totalQuestions > 0 ? Math.round((calculateScore() / Math.max(1, currentQuestionIndex + (hasSubmitted ? 1 : 0))) * 100) : 0}%</span></span>
                        </div>
                    </div>
                    <span className="font-medium">{Math.round(progress)}%</span>
                </div>
                <div className="h-2 bg-secondary rounded-full overflow-hidden">
                    <div
                        className="h-full bg-primary transition-all duration-300 ease-out"
                        style={{ width: `${progress}%` }}
                    />
                </div>
            </div>

            {/* Question Card */}
            <Card className="mb-8 border-border">
                <CardContent className="p-6 sm:p-10">
                    <h2 className="text-xl font-bold mb-8 text-foreground">{currentQuestion.text}</h2>

                    <div className="space-y-3">
                        {currentQuestion.options.map((option, index) => {
                            const isSelected = selectedAnswers[currentQuestionIndex] === index;
                            const isCorrect = index === currentQuestion.correctAnswer;

                            // Only show result styles if submitted
                            const showResult = hasSubmitted;

                            let buttonStyle = "bg-card border-input text-foreground hover:bg-accent hover:border-accent-foreground/30";
                            let iconStyle = "border-muted-foreground/30 group-hover:border-muted-foreground/50";

                            if (showResult) {
                                if (isSelected) {
                                    if (isCorrect) {
                                        // Selected & Correct -> Green
                                        buttonStyle = "bg-green-500/20 border-green-500 text-green-700 dark:text-green-400 font-medium opacity-100";
                                        iconStyle = "border-green-500 bg-green-500 text-white";
                                    } else {
                                        // Selected & Incorrect -> Red
                                        buttonStyle = "bg-red-500/20 border-red-500 text-red-700 dark:text-red-400 font-medium opacity-100";
                                        iconStyle = "border-red-500 bg-red-500 text-white";
                                    }
                                } else if (isCorrect) {
                                    // Not Selected & Correct -> Green (to show the right answer)
                                    buttonStyle = "bg-green-500/20 border-green-500 text-green-700 dark:text-green-400 font-medium opacity-100";
                                    iconStyle = "border-green-500 bg-green-500 text-white";
                                } else {
                                    // Not Selected & Incorrect -> Dimmed
                                    buttonStyle = "opacity-50 grayscale";
                                }
                            } else if (isSelected) {
                                // Selected but not submitted yet
                                buttonStyle = "bg-primary/10 border-primary text-primary font-medium";
                                iconStyle = "border-primary bg-primary text-primary-foreground";
                            }

                            return (
                                <button
                                    key={index}
                                    onClick={() => handleOptionSelect(index)}
                                    disabled={hasSubmitted}
                                    className={cn(
                                        "w-full text-left p-4 rounded-xl border transition-all duration-200 flex items-center justify-between group",
                                        buttonStyle
                                    )}
                                >
                                    <span className="flex-1">{option}</span>
                                    <div className={cn(
                                        "w-5 h-5 rounded-full border flex items-center justify-center ml-4 transition-colors",
                                        iconStyle
                                    )}>
                                        {showResult && isSelected && (
                                            isCorrect ? <CheckCircle className="w-3 h-3" /> : <XCircle className="w-3 h-3" />
                                        )}
                                        {!showResult && isSelected && <div className="w-2 h-2 bg-primary-foreground rounded-full" />}
                                    </div>
                                </button>
                            );
                        })}
                    </div>

                    {/* Explanation Section */}
                    {(explanation || isLoadingExplanation) && (
                        <div className={cn(
                            "mt-6 p-4 rounded-lg animate-in fade-in slide-in-from-top-2 border",
                            isLoadingExplanation
                                ? "bg-muted/30 border-muted"
                                : (selectedAnswers[currentQuestionIndex] === currentQuestion.correctAnswer
                                    ? "bg-green-500/5 border-green-500/20"
                                    : "bg-red-500/5 border-red-500/20")
                        )}>
                            <h3 className={cn(
                                "font-semibold mb-2 flex items-center gap-2",
                                isLoadingExplanation ? "text-muted-foreground" : (
                                    selectedAnswers[currentQuestionIndex] === currentQuestion.correctAnswer
                                        ? "text-green-600 dark:text-green-400"
                                        : "text-red-600 dark:text-red-400"
                                )
                            )}>
                                <BrainCircuit className="w-4 h-4" />
                                {isLoadingExplanation ? "Generando explicación..." : (
                                    selectedAnswers[currentQuestionIndex] === currentQuestion.correctAnswer ? "¡Correcto!" : "Explicación"
                                )}
                            </h3>
                            <div className="text-sm text-foreground/90 leading-relaxed">
                                {isLoadingExplanation ? (
                                    <div className="flex items-center gap-2 text-muted-foreground">
                                        <span className="animate-pulse">Analizando respuesta...</span>
                                    </div>
                                ) : (
                                    <MarkdownRenderer content={explanation || ""} />
                                )}
                            </div>
                        </div>
                    )}

                    {/* Hint Section */}
                    {hint && !hasSubmitted && (
                        <div className="mt-6 p-4 bg-yellow-500/5 border border-yellow-500/20 rounded-lg animate-in fade-in slide-in-from-top-2">
                            <h3 className="font-semibold text-yellow-600 dark:text-yellow-400 mb-1 flex items-center gap-2">
                                <span className="text-lg">💡</span>
                                Pista
                            </h3>
                            <p className="text-sm text-foreground/80 leading-relaxed">
                                {hint}
                            </p>
                        </div>
                    )}

                </CardContent>
            </Card>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="flex gap-2 w-full sm:w-auto">
                    {!hasSubmitted && (
                        <Button
                            variant="ghost"
                            onClick={handleGetHint}
                            disabled={selectedAnswers[currentQuestionIndex] !== undefined || isLoadingHint}
                            className="text-muted-foreground hover:text-foreground flex-1 sm:flex-none"
                        >
                            {isLoadingHint ? "..." : "Pista"}
                        </Button>
                    )}
                    {hasSubmitted && !explanation && !isLoadingExplanation && (
                        <Button
                            variant="outline"
                            onClick={handleExplain}
                            className="gap-2 text-indigo-600 border-indigo-200 hover:bg-indigo-50 dark:text-indigo-400 dark:border-indigo-900 dark:hover:bg-indigo-950/50"
                        >
                            <Sparkles className="w-4 h-4" />
                            Explicar con IA
                        </Button>
                    )}
                </div>

                {hasSubmitted ? (
                    <Button
                        onClick={handleNext}
                        size="lg"
                        className="gap-2 w-full sm:w-auto"
                    >
                        {currentQuestionIndex === totalQuestions - 1 ? "Finalizar" : "Siguiente"}
                        <ArrowRight className="w-4 h-4" />
                    </Button>
                ) : (
                    <Button
                        onClick={handleSubmit}
                        disabled={selectedAnswers[currentQuestionIndex] === undefined || isLoadingExplanation}
                        size="lg"
                        className="gap-2 w-full sm:w-auto"
                    >
                        {isLoadingExplanation ? "Verificando..." : "Responder"}
                        <ArrowRight className="w-4 h-4" />
                    </Button>
                )}
            </div>
        </div>
    );
}
