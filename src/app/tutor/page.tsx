import { Chat } from "@/components/ai/Chat";

export default function TutorPage() {
    return (
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="mb-8 text-center">
                <h1 className="text-4xl font-bold mb-4">Tutor Inteligente</h1>
                <p className="text-slate-400 text-lg max-w-2xl mx-auto">
                    ¿Tienes dudas? Pregúntale a nuestra IA entrenada en Física II.
                    Te explicará conceptos, resolverá ejercicios y te ayudará a estudiar.
                </p>
            </div>

            <Chat />
        </div>
    );
}
