import { useEffect, useRef, useState } from 'react'

const FloatingToolbar = ({ editor, selection, actions, aiTransformSelected, PreviewModal }) => {
  const [coords, setCoords] = useState(null)
  const [loading, setLoading] = useState(false)
  const [modalOpen, setModalOpen] = useState(false)
  const [original, setOriginal] = useState('')
  const [suggestion, setSuggestion] = useState('')
  const ref = useRef(null)

  useEffect(() => {
	if (!editor || !selection) return
	const domSelection = window.getSelection()
	if (!domSelection?.rangeCount) return setCoords(null)
	const range = domSelection.getRangeAt(0)
	const rect = range.getBoundingClientRect()
	setCoords({ left: rect.left + window.scrollX, top: rect.top + window.scrollY - 50 })
  }, [editor, selection])

  const runAction = async (key) => {
	try {
	  setLoading(true)
	  const result = await aiTransformSelected(selection.text, key)
	  setOriginal(selection.text)
	  setSuggestion(result)
	  setModalOpen(true)
	} catch (e) {
	  alert('AI error. Check console and your API key in .env.')
	  console.error(e)
	} finally {
	  setLoading(false)
	}
  }

  const confirm = () => {
	if (!editor) return
	editor.commands.insertContent(suggestion)
	setModalOpen(false)
  }

  if (!coords) return null

  return (
	<>
	  <div ref={ref} style={{ left: coords.left, top: coords.top }} className="absolute z-40">
		<div className="relative bg-gray-900 text-gray-100 rounded-xl shadow-soft border border-border px-2 py-1 flex gap-1 items-center">
		  {actions.map(a => (
			<button key={a.key} disabled={loading} onClick={() => runAction(a.key)} className="px-2 py-1 text-sm hover:bg-gray-800 rounded-lg disabled:opacity-60">
			  {a.label}
			</button>
		  ))}
		  <div className="toolbar-arrow" />
		</div>
	  </div>
	  <PreviewModal open={modalOpen} original={original} suggestion={suggestion} onConfirm={confirm} onClose={() => setModalOpen(false)} />
	</>
  )
}

export default FloatingToolbar