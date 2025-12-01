"use client";

import { useState, useEffect, useMemo } from "react";
import { Quiz, Question } from "@/types";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { CheckCircle, XCircle, RefreshCw, ArrowRight, Trophy, Clock, Play, BrainCircuit, Sparkles } from "lucide-react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { MarkdownRenderer } from "@/components/ui/MarkdownRenderer";

interface GeneralQuizClientProps {
    quizzes: Quiz[];
}

type QuizStep = 'selection' | 'playing' | 'results';

export function GeneralQuizClient({ quizzes }: GeneralQuizClientProps) {
    const [step, setStep] = useState<QuizStep>('selection');
    const [selectedTopicSlugs, setSelectedTopicSlugs] = useState<string[]>(
        quizzes.map(q => q.topicSlug)
    );
    const [questions, setQuestions] = useState<Question[]>([]);
    const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
    const [selectedAnswers, setSelectedAnswers] = useState<Record<number, number>>({});
    const [startTime, setStartTime] = useState<number>(0);
    const [elapsedSeconds, setElapsedSeconds] = useState(0);
    const [timerInterval, setTimerInterval] = useState<NodeJS.Timeout | null>(null);

    // New State for Flow
    const [hasSubmitted, setHasSubmitted] = useState(false);
    const [explanation, setExplanation] = useState<string | null>(null);
    const [isLoadingExplanation, setIsLoadingExplanation] = useState(false);

    // Selection Logic
    const toggleTopic = (slug: string) => {
        setSelectedTopicSlugs(prev =>
            prev.includes(slug)
                ? prev.filter(s => s !== slug)
                : [...prev, slug]
        );
    };

    const selectAll = () => setSelectedTopicSlugs(quizzes.map(q => q.topicSlug));
    const deselectAll = () => setSelectedTopicSlugs([]);

    const startQuiz = () => {
        const selectedQuizzes = quizzes.filter(q => selectedTopicSlugs.includes(q.topicSlug));
        const allQuestions = selectedQuizzes.flatMap(q => q.questions);

        // Shuffle questions
        const shuffled = [...allQuestions].sort(() => Math.random() - 0.5);

        setQuestions(shuffled);
        setCurrentQuestionIndex(0);
        setSelectedAnswers({});
        setStep('playing');
        setStartTime(Date.now());
        setElapsedSeconds(0);
        setHasSubmitted(false);
        setExplanation(null);
    };

    // Timer Logic
    useEffect(() => {
        if (step === 'playing') {
            const interval = setInterval(() => {
                setElapsedSeconds(Math.floor((Date.now() - startTime) / 1000));
            }, 1000);
            setTimerInterval(interval);
            return () => clearInterval(interval);
        } else if (timerInterval) {
            clearInterval(timerInterval);
        }
    }, [step, startTime]);

    // Quiz Logic
    const handleOptionSelect = (optionIndex: number) => {
        if (hasSubmitted) return;
        setSelectedAnswers(prev => ({
            ...prev,
            [currentQuestionIndex]: optionIndex
        }));
    };

    const handleSubmit = () => {
        if (selectedAnswers[currentQuestionIndex] === undefined) return;
        setHasSubmitted(true);
    };

    const handleExplain = async () => {
        setIsLoadingExplanation(true);
        const currentQuestion = questions[currentQuestionIndex];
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
            }
        } catch (error) {
            console.error("Error getting explanation:", error);
        } finally {
            setIsLoadingExplanation(false);
        }
    };

    const handleNext = () => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
            setHasSubmitted(false);
            setExplanation(null);
        } else {
            setStep('results');
        }
    };

    const formatTime = (seconds: number) => {
        const mins = Math.floor(seconds / 60);
        const secs = seconds % 60;
        return `${mins}:${secs.toString().padStart(2, '0')}`;
    };

    const calculateScore = () => {
        let correct = 0;
        questions.forEach((q, index) => {
            if (selectedAnswers[index] === q.correctAnswer) {
                correct++;
            }
        });
        return correct;
    };

    const resetQuiz = () => {
        setStep('selection');
        setSelectedAnswers({});
        setQuestions([]);
        setElapsedSeconds(0);
        setHasSubmitted(false);
        setExplanation(null);
    };

    if (step === 'selection') {
        return (
            <div className="max-w-4xl mx-auto">
                <Card className="border-border">
                    <CardContent className="p-6 sm:p-8">
                        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-6 gap-4">
                            <div>
                                <h2 className="text-2xl font-bold text-foreground">Configuración del Quiz</h2>
                                <p className="text-muted-foreground">Selecciona los temas que deseas incluir</p>
                            </div>
                            <div className="flex gap-2">
                                <Button variant="outline" size="sm" onClick={selectAll}>Todos</Button>
                                <Button variant="outline" size="sm" onClick={deselectAll}>Ninguno</Button>
                            </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                            {quizzes.map((quiz) => (
                                <div
                                    key={quiz.topicSlug}
                                    onClick={() => toggleTopic(quiz.topicSlug)}
                                    className={cn(
                                        "flex items-center p-3 rounded-lg border cursor-pointer transition-all duration-200",
                                        selectedTopicSlugs.includes(quiz.topicSlug)
                                            ? "bg-primary/10 border-primary"
                                            : "bg-card border-input hover:border-primary/50"
                                    )}
                                >
                                    <div className={cn(
                                        "w-5 h-5 rounded border flex items-center justify-center mr-3 transition-colors",
                                        selectedTopicSlugs.includes(quiz.topicSlug)
                                            ? "bg-primary border-primary text-primary-foreground"
                                            : "border-muted-foreground"
                                    )}>
                                        {selectedTopicSlugs.includes(quiz.topicSlug) && (
                                            <svg className="w-3.5 h-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                                            </svg>
                                        )}
                                    </div>
                                    <span className={cn(
                                        "text-sm font-medium",
                                        selectedTopicSlugs.includes(quiz.topicSlug) ? "text-primary" : "text-foreground"
                                    )}>
                                        {quiz.title.replace('Quiz de ', '')}
                                    </span>
                                </div>
                            ))}
                        </div>

                        <div className="flex justify-end">
                            <Button
                                onClick={startQuiz}
                                disabled={selectedTopicSlugs.length === 0}
                                size="lg"
                                className="gap-2"
                            >
                                <Play className="w-4 h-4" />
                                Comenzar Quiz
                            </Button>
                        </div>
                    </CardContent>
                </Card>
            </div>
        );
    }

    if (step === 'results') {
        const score = calculateScore();
        const total = questions.length;
        const percentage = Math.round((score / total) * 100);

        return (
            <Card className="max-w-2xl mx-auto text-center animate-in fade-in zoom-in-95 duration-500 border-border">
                <CardContent className="pt-8 pb-8">
                    <div className="w-16 h-16 bg-yellow-500/10 rounded-full flex items-center justify-center mx-auto mb-6">
                        <Trophy className="w-8 h-8 text-yellow-500" />
                    </div>

                    <h2 className="text-2xl font-bold mb-2 text-foreground">¡Quiz Completado!</h2>
                    <div className="flex justify-center gap-6 mb-8 text-muted-foreground">
                        <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span>{formatTime(elapsedSeconds)}</span>
                        </div>
                        <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4" />
                            <span>{score}/{total} aciertos</span>
                        </div>
                    </div>

                    <div className="text-5xl font-bold text-foreground mb-4">
                        {percentage}%
                    </div>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
                        <Button variant="outline" onClick={resetQuiz} className="gap-2">
                            <RefreshCw className="w-4 h-4" />
                            Configurar Nuevo Quiz
                        </Button>
                        <Button asChild className="gap-2">
                            <Link href="/quiz">
                                Volver al Menú
                            </Link>
                        </Button>
                    </div>
                </CardContent>
            </Card>
        );
    }

    // Playing State
    const currentQuestion = questions[currentQuestionIndex];
    const progress = ((currentQuestionIndex + 1) / questions.length) * 100;

    return (
        <div className="max-w-3xl mx-auto">
            {/* Header Info */}
            <div className="flex justify-between items-center mb-6">
                <Badge variant="outline" className="text-sm py-1 px-3 gap-2">
                    <Clock className="w-3.5 h-3.5" />
                    {formatTime(elapsedSeconds)}
                </Badge>
                <div className="flex flex-col items-end">
                    <div className="text-sm text-muted-foreground">
                        Pregunta {currentQuestionIndex + 1} de {questions.length}
                    </div>
                    <div className="flex gap-3 mt-1">
                        <span className="text-xs">Aciertos: <span className="text-green-600 font-bold">{calculateScore()}</span></span>
                        <span className="text-xs">Precisión: <span className="text-blue-600 font-bold">{questions.length > 0 ? Math.round((calculateScore() / Math.max(1, currentQuestionIndex + (hasSubmitted ? 1 : 0))) * 100) : 0}%</span></span>
                    </div>
                </div>
            </div>

            {/* Progress Bar */}
            <div className="mb-8">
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

                </CardContent>
            </Card>

            {/* Navigation */}
            <div className="flex justify-end gap-2">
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
                {hasSubmitted ? (
                    <Button
                        onClick={handleNext}
                        size="lg"
                        className="gap-2"
                    >
                        {currentQuestionIndex === questions.length - 1 ? "Finalizar" : "Siguiente"}
                        <ArrowRight className="w-4 h-4" />
                    </Button>
                ) : (
                    <Button
                        onClick={handleSubmit}
                        disabled={selectedAnswers[currentQuestionIndex] === undefined || isLoadingExplanation}
                        size="lg"
                        className="gap-2"
                    >
                        {isLoadingExplanation ? "Verificando..." : "Responder"}
                        <ArrowRight className="w-4 h-4" />
                    </Button>
                )}
            </div>
        </div>
    );
}
