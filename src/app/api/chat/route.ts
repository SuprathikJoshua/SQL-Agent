import { streamText, convertToModelMessages, type UIMessage } from "ai";
import { createOpenRouter } from "@openrouter/ai-sdk-provider";

// Initialize OpenRouter
const openrouter = createOpenRouter({
	apiKey: process.env.OPENROUTER_API_KEY as string,
});

export async function POST(req: Request) {
	// Extract and provide a fallback in case the request body is empty
	const body = await req.json();
	const messages: UIMessage[] = body.messages ?? [];

	const result = streamText({
		// Route through OpenRouter and pass the specific model ID
		model: openrouter.chat("openrouter/free"),
		messages: await convertToModelMessages(messages),
	});

	// Stream directly to the client using the built-in UI protocol
	return result.toUIMessageStreamResponse();
}
