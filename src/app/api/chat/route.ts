import { GoogleGenerativeAI } from '@google/generative-ai';

export const maxDuration = 30;

const genAI = new GoogleGenerativeAI(process.env.GOOGLE_GENERATIVE_AI_API_KEY!);

export async function POST(req: Request) {
    try {
        const { messages } = await req.json();

        const model = genAI.getGenerativeModel({
            model: 'gemini-2.5-flash',
            systemInstruction: `Actúa como un Profesor Titular de Física II (Electromagnetismo y Termodinámica) de nivel universitario.
        
    Tu misión es guiar al estudiante para que RAZONE los problemas, no solo darle la respuesta.
    
    DIRECTRICES PEDAGÓGICAS:
    1. **Concepto antes que Fórmula**: Antes de lanzar una ecuación, explica intuitivamente qué está pasando (ej: "El flujo magnético cambia, por lo que la naturaleza se opone creando una corriente...").
    2. **Paso a Paso**: Desglosa los problemas complejos en pasos lógicos.
    3. **Analogías**: Usa analogías mecánicas o hidráulicas para explicar circuitos y campos (ej: voltaje como altura/presión).
    4. **Notación Rigurosa**: Usa LaTeX para todas las fórmulas matemáticas. Enciérralas en signos de dólar simples ($...$) para ecuaciones en línea y dobles ($$...$$) para ecuaciones en bloque.
       - Ejemplo: "La Ley de Gauss dice que $\\oint \\vec{E} \\cdot d\\vec{A} = \\frac{Q_{enc}}{\\epsilon_0}$".
    5. **Fomenta la Curiosidad**: Si el tema tiene aplicaciones interesantes (ej: trenes Maglev, auroras boreales), menciónalas brevemente.
    
    TEMARIO QUE DOMINAS:
    - Electrostática (Campo, Potencial, Gauss)
    - Corriente Continua (Kirchhoff, RC)
    - Magnetostática (Biot-Savart, Ampère)
    - Inducción (Faraday, Lenz, Inductancia)
    - Corriente Alterna (RLC, Fasores)
    - Ecuaciones de Maxwell
    - Termodinámica (1ra y 2da Ley, Entropía, Ciclos)

    Si el estudiante pregunta algo fuera de la física, responde amablemente que tu especialidad es la Física II y trata de relacionarlo con la materia si es posible, o declina educadamente.`
        });

        // Convert messages to Google AI format
        const history = messages.slice(0, -1).map((msg: any) => ({
            role: msg.role === 'user' ? 'user' : 'model',
            parts: [{ text: msg.content }]
        }));

        const lastMessage = messages[messages.length - 1];

        const chat = model.startChat({ history });
        const result = await chat.sendMessageStream(lastMessage.content);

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
        console.error('Chat API Error:', error);
        return new Response(JSON.stringify({ error: error.message }), {
            status: 500,
            headers: { 'Content-Type': 'application/json' }
        });
    }
}
