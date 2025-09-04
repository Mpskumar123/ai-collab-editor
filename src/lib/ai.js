import axios from 'axios'


const OPENAI_URL = 'https://api.openai.com/v1/chat/completions'
const OPENROUTER_URL = 'https://openrouter.ai/api/v1/chat/completions'
const HF_URL = 'https://api-inference.huggingface.co/models/HuggingFaceH4/zephyr-7b-beta'


export async function aiComplete({ system, messages }) {
// Prefer OpenAI, fallback to OpenRouter, else mock.
const openaiKey = import.meta.env.VITE_OPENAI_API_KEY
const openaiModel = import.meta.env.VITE_OPENAI_MODEL || 'gpt-4o-mini'
const openrouterKey = import.meta.env.VITE_OPENROUTER_API_KEY
const openrouterModel = import.meta.env.VITE_OPENROUTER_MODEL || 'openai/gpt-4o-mini'
const hfKey = import.meta.env.VITE_HF_API_KEY

// API keys are loaded from .env via import.meta.env and never hardcoded.

try {
  // Prepend system message if provided
  const fullMessages = system
	? [{ role: 'system', content: system }, ...messages]
	: messages;

	if (openaiKey) {
		const res = await axios.post(
			OPENAI_URL,
			{ model: openaiModel, messages: fullMessages, temperature: 0.2 },
			{ headers: { Authorization: `Bearer ${openaiKey}` } }
		);
		return res.data.choices?.[0]?.message?.content?.trim() ?? '';
	}
	if (openrouterKey) {
		const res = await axios.post(
			OPENROUTER_URL,
			{ model: openrouterModel, messages: fullMessages, temperature: 0.2 },
			{ headers: { Authorization: `Bearer ${openrouterKey}` } }
		);
		return res.data.choices?.[0]?.message?.content?.trim() ?? '';
	}
	if (hfKey) {
		// Hugging Face expects a single prompt string
		const prompt = fullMessages.map(m => m.content).join('\n')
		const res = await axios.post(
			HF_URL,
			{ inputs: prompt },
			{ headers: { Authorization: `Bearer ${hfKey}` } }
		);
		// Some models return an array, some return an object
		if (Array.isArray(res.data)) {
			return res.data[0]?.generated_text?.trim() ?? '';
		} else {
			return res.data.generated_text?.trim() ?? '';
		}
	}
} catch (err) {
  console.error('AI error', err?.response?.data || err.message);
  throw err;
}


// Mock (no keys provided)
const lastUser = messages.filter(m => m.role === 'user').pop()?.content || ''
return `Mock AI suggestion for: "${lastUser.slice(0, 120)}"\n\n— Rephrased concisely.`
}


export async function aiTransformSelected(text, mode) {
const system = `You are an expert editor. You will ${mode} the user's selected text. Return ONLY the edited text, no explanations.`
const content = `Selected Text:\n"""${text}"""\n\nTask: ${mode}. Return only the result.`
return aiComplete({ system, messages: [
{ role: 'system', content: system },
{ role: 'user', content }
]})
}


export async function aiChat(messages) {
const system = 'You are a helpful writing assistant that can also propose in-editor edits. Use triple-fence blocks like ```REPLACE\n...``` to suggest full-document replacements when appropriate.'
return aiComplete({ system, messages: [
{ role: 'system', content: system },
...messages
]})
}