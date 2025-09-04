import { useRef, useState } from 'react';

const ChatSidebar = ({ agentSearchAndSummarize, aiChat, applyFromFence, editor }) => {
  const listRef = useRef(null);
  const [messages, setMessages] = useState([]);
  const [input, setInput] = useState('');
  const [busy, setBusy] = useState(false);

  const scrollToEnd = () => {
	if (listRef.current) {
	  listRef.current.scrollTop = listRef.current.scrollHeight;
	}
  };

  const handleSend = async (e) => {
	e.preventDefault();
	if (!input.trim()) return;
	const newMsgs = [...messages, { role: 'user', content: input }];
	setMessages(newMsgs);
	setInput('');
	setBusy(true);
	scrollToEnd();

	try {
	  let content = '';
	  // Simple Agent trigger
	  if (/find latest news|web search|search/i.test(newMsgs.at(-1).content)) {
		const summary = await agentSearchAndSummarize(newMsgs.at(-1).content);
		content = summary;
		// optional: insert into editor
		editor?.commands.insertContent(`\n\n**Agent Summary:**\n${summary}`);
	  } else {
		content = await aiChat(newMsgs);
		applyFromFence(content);
	  }
	  setMessages(m => [...m, { role: 'assistant', content }]);
	} catch (err) {
	  setMessages(m => [...m, { role: 'assistant', content: `Error: ${err.message}` }]);
	} finally {
	  setBusy(false);
	  scrollToEnd();
	}
  };

  return (
	<aside className="w-full h-full flex flex-col">
	  <div ref={listRef} className="flex-1 overflow-y-auto space-y-3 p-3">
		{messages.map((m, i) => (
		  <div key={i} className={`p-3 rounded-2xl border ${m.role==='assistant' ? 'bg-[#0b1119] text-gray-100 border-border' : 'bg-[#0f141c] text-gray-200 border-border'}`}>
			<div className="text-xs uppercase tracking-wide text-gray-400 mb-1">{m.role}</div>
			<div className="whitespace-pre-wrap leading-relaxed">{m.content}</div>
		  </div>
		))}
	  </div>
	  <form onSubmit={handleSend} className="p-3 border-t border-border flex gap-2">
		<input
		  value={input}
		  onChange={e => setInput(e.target.value)}
		  className="flex-1 bg-[#0b1119] border border-border rounded-xl px-3 py-2 text-gray-100 outline-none focus:ring-2 focus:ring-accent"
		  placeholder="Type a message… "
		/>
		<button disabled={busy} className="px-4 py-2 rounded-xl bg-accent text-white hover:opacity-90 disabled:opacity-50">Send</button>
	  </form>
	</aside>
  );
};

export default ChatSidebar;