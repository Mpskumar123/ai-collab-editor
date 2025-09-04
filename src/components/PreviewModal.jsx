

export default function PreviewModal({ open, original, suggestion, onConfirm, onClose }) {
if (!open) return null
return (
<div className="modal-backdrop" onClick={onClose}>
<div className="modal-card" onClick={e => e.stopPropagation()}>
<div className="flex items-center justify-between mb-4">
<h3 className="text-white text-lg font-semibold">Preview: Original vs AI Suggestion</h3>
<button onClick={onClose} className="text-gray-300 hover:text-white">✕</button>
</div>
<div className="grid grid-cols-1 md:grid-cols-2 gap-4">
<div className="border border-border rounded-xl p-3 bg-[#0b1119]">
<div className="text-sm text-gray-400 mb-2">Original</div>
<pre className="text-gray-100 whitespace-pre-wrap leading-relaxed">{original}</pre>
</div>
<div className="border border-border rounded-xl p-3 bg-[#0b1119]">
<div className="text-sm text-gray-400 mb-2">Suggestion</div>
<pre className="text-gray-100 whitespace-pre-wrap leading-relaxed">{suggestion}</pre>
</div>
</div>
<div className="flex justify-end gap-3 mt-5">
<button onClick={onClose} className="px-4 py-2 rounded-xl bg-gray-700 text-white hover:bg-gray-600">Cancel</button>
<button onClick={onConfirm} className="px-4 py-2 rounded-xl bg-accent text-white hover:opacity-90">Confirm</button>
</div>
</div>
</div>
)
}