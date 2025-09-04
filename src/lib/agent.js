import axios from 'axios'
import { aiComplete } from './ai'


export async function agentSearchAndSummarize(query) {
	const key = import.meta.env.VITE_TAVILY_API_KEY
	if (!key) {
		return `No Tavily key set. (VITE_TAVILY_API_KEY)\n\nWould have searched for: ${query}`
	}
	try {
		const search = await axios.post('https://api.tavily.com/search', {
			api_key: key,
			query,
			search_depth: 'advanced',
			include_answer: true,
			max_results: 5,
			include_domains: [],
		})
		const results = search.data.results || []
		const context = results.map((r, i) => `#${i+1} ${r.title}\n${r.url}\n${r.content?.slice(0,500) || ''}`).join('\n\n')

		const summary = await aiComplete({
			system: 'You are a precise researcher. Summarize objectively with bullet points and short paragraphs. Include citations as [#n].',
			messages: [
				{ role: 'user', content: `Summarize the latest info about: ${query}. Use the following web snippets as context and include inline citation markers like [#1].\n\n${context}` }
			]
		})

		return summary
	} catch (error) {
		return `Error during search or summarization: ${error.message || error}`
	}
}