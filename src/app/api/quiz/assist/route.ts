import { GoogleGenerativeAI } from '@google/generative-ai';

export const maxDuration = 30;

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY!);

export async function POST(req: Request) {
    try {
        const { type, question, options, correctAnswer, selectedAnswer, context } = await req.json();

        let systemPrompt = '';
        let userPrompt = '';

        if (type === 'hint') {
            systemPrompt = `Actúa como un Profesor Titular de Física II. Tu objetivo es ayudar al estudiante a razonar la respuesta correcta SIN dársela directamente.
        
        DIRECTRICES:
        1. Sé sutil. No reveles la respuesta.
        2. Guía el pensamiento del estudiante hacia el concepto clave.
        3. Sé breve y conciso (máximo 2 frases).
        4. Usa un tono alentador.`;

            userPrompt = `Pregunta: "${question}"
        Opciones: ${JSON.stringify(options)}
        Respuesta Correcta: "${options[correctAnswer]}"
        
        Dame una pista pequeña para ayudarme a encontrar la respuesta correcta.`;
        } else if (type === 'explanation') {
            systemPrompt = `Actúa como un Profesor Titular de Física II. Tu objetivo es explicar por qué una respuesta es incorrecta y aclarar el concepto.
        
        DIRECTRICES:
        1. Explica brevemente por qué la respuesta seleccionada es incorrecta (si lo es).
        2. Aclara el concepto correcto de forma concisa.
        3. IMPORTANTE: Usa SIEMPRE formato LaTeX estándar para fórmulas: $...$ para inline y $$...$$ para bloque.
        4. Usa negritas para conceptos clave.
        5. Sé directo, evita saludos innecesarios. Máximo 3 párrafos.`;

            userPrompt = `Pregunta: "${question}"
        Opciones: ${JSON.stringify(options)}
        Respuesta Correcta: "${options[correctAnswer]}"
        Respuesta Seleccionada (Incorrecta): "${options[selectedAnswer]}"
        
        Explícame por qué mi respuesta es incorrecta y cuál es el razonamiento correcto.`;
        }

        if (context) {
            userPrompt += `\n\nContexto adicional: ${context}`;
        }

        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            systemInstruction: systemPrompt
        });

        const result = await model.generateContentStream(userPrompt);

        // Create streaming response
        const encoder = new TextEncoder();
        const stream = new ReadableStream({
            async start(controller) {
                try {
                    for await (const chunk of result.stream) {
                        const text = chunk.text();
                        controller.enqueue(encoder.encode(text));
                    }
                    controller.close();
                } catch (error) {
                    controller.error(error);
                }
            }
        });

        return new Response(stream, {
            headers: {
                'Content-Type': 'text/plain; charset=utf-8',
                'Cache-Control': 'no-cache',
                'Connection': 'keep-alive'
            }
        });
    } catch (error: any) {
        console.error('Quiz Assist API Error:', error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
