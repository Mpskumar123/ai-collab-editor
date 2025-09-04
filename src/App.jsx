import { useRef, useState } from 'react'
import Editor from './components/Editor'
import ChatSidebar from './components/ChatSidebar'
import FloatingToolbar from './components/FloatingToolbar'
import { aiChat, aiTransformSelected } from './lib/ai'
import { agentSearchAndSummarize } from './lib/agent'
import PreviewModal from './components/PreviewModal'

export default function App() {
	const [selection, setSelection] = useState({ from: 0, to: 0, text: '' })
	const editorRef = useRef(null)
	const getEditor = useRef(null)

	// Replace editor content with AI suggestion
	const applyFromFence = (content) => {
		if (editorRef.current && typeof editorRef.current.commands?.setContent === 'function') {
			editorRef.current.commands.setContent(content)
		}
	}

	return (
		<div className="min-h-screen text-gray-100">
			<header className="border-b border-border sticky top-0 z-10 bg-bg/80 backdrop-blur">
				<div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
					<h1 className="text-xl font-semibold">Live Collaborative AI Editor</h1>
					<div className="text-sm text-gray-400">Vite + React • TipTap • Y.js • Tailwind</div>
				</div>
			</header>

			<main className="max-w-7xl mx-auto px-4 py-4 grid grid-cols-1 lg:grid-cols-3 gap-4">
				<section className="lg:col-span-2 relative">
					<Editor onSelectionChange={setSelection} onReady={ed => editorRef.current = ed} getEditor={getEditor} />
											{editorRef.current && (
												<FloatingToolbar
													editor={editorRef.current}
													selection={selection}
													actions={[
														{ key: 'shorten', label: 'Shorten' },
														{ key: 'lengthen', label: 'Lengthen' },
														{ key: 'table', label: 'Convert to Table' },
														{ key: 'edit', label: 'Edit with AI' }
													]}
													aiTransformSelected={aiTransformSelected}
													PreviewModal={PreviewModal}
												/>
											)}
				</section>
				<aside className="lg:col-span-1 rounded-2xl border border-border bg-panel min-h-[560px]">
					<ChatSidebar
						editor={editorRef.current}
						aiChat={aiChat}
						agentSearchAndSummarize={agentSearchAndSummarize}
						applyFromFence={applyFromFence}
					/>
				</aside>
			</main>

			<footer className="text-center text-xs text-gray-500 pb-6">
				Live Collaborative AI Editor &mdash; Chat with an AI assistant, apply AI-powered edits, and test agent workflows with web search. Built with React, TipTap, Y.js, Tailwind, and Hugging Face.
			</footer>
		</div>
	)
}