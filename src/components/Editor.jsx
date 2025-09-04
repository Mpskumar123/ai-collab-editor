import { useEffect, useMemo, useRef, useState } from 'react'
import * as Y from 'yjs'
import { WebsocketProvider } from 'y-websocket'
import { useEditor, EditorContent } from '@tiptap/react'
import StarterKit from '@tiptap/starter-kit'
import Placeholder from '@tiptap/extension-placeholder'
import Collaboration from '@tiptap/extension-collaboration'
import CollaborationCursor from '@tiptap/extension-collaboration-cursor'


export default function Editor({ onSelectionChange, onReady, getEditor }) {
const ydoc = useMemo(() => new Y.Doc(), [])
const room = import.meta.env.VITE_ROOM_ID || 'demo-room-1'
const wsEndpoint = import.meta.env.VITE_COLLAB_WS || 'wss://demos.yjs.dev'


const providerRef = useRef(null)
const [status, setStatus] = useState('connecting')


const editor = useEditor({
extensions: [
StarterKit.configure({ history: false }),
Placeholder.configure({ placeholder: 'Start writing… Use the chat to get help. Select text to open the AI toolbar.' }),
Collaboration.configure({ document: ydoc }),
// provider will be set after initialization
],
content: '',
onSelectionUpdate: ({ editor }) => {
const { from, to } = editor.state.selection
onSelectionChange?.({ from, to, text: editor.state.doc.textBetween(from, to, '\n') })
},
})


useEffect(() => {
const provider = new WebsocketProvider(wsEndpoint, room, ydoc)
providerRef.current = provider
const updateStatus = () => setStatus(provider.wsconnected ? 'connected' : 'connecting')
provider.on('status', updateStatus)
updateStatus()

// Update CollaborationCursor extension with provider when available
if (editor) {
  editor.extensionManager.extensions.forEach(ext => {
	if (ext.name === 'collaborationCursor') {
	  ext.options.provider = provider
	}
  })
}

return () => provider.destroy()
}, [wsEndpoint, room, ydoc, editor])


useEffect(() => {
if (editor) onReady?.(editor)
}, [editor, onReady])


useEffect(() => { if (getEditor) getEditor.current = editor }, [getEditor, editor])


return (
<div className="h-full flex flex-col">
<div className="flex items-center gap-2 text-xs text-gray-400 mb-2">
<span className={`w-2 h-2 rounded-full ${status==='connected' ? 'bg-green-500' : 'bg-yellow-500'}`}></span>
<span>Room: <b className="text-gray-200">{room}</b></span>
</div>
<div className="rounded-2xl border border-border bg-panel p-4 h-full">
<EditorContent editor={editor} className="prose prose-invert max-w-none min-h-[480px]" />
</div>
</div>
)
}
