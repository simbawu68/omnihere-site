import { useEffect, useRef } from 'react'
import MDEditor, { insertTextAtPosition } from '@uiw/react-md-editor/nohighlight'
import '@uiw/react-md-editor/markdown-editor.css'
import { renderWithFigures } from '@/lib/markdown'

export interface MdEditorHandle {
  /** Insert text/Markdown/HTML5 at the current cursor position in the source pane. */
  insert: (snippet: string) => void
}

/**
 * Split-pane Markdown + HTML5 editor.
 * Left: Markdown source (raw HTML5 tags are preserved verbatim).
 * Right: live HTML5 preview rendered by the exact same renderer as the live site.
 */
export default function MdEditor({
  value,
  onChange,
  onReady,
  height = 560,
}: {
  value: string
  onChange: (v: string) => void
  onReady?: (handle: MdEditorHandle) => void
  height?: number
}) {
  const box = useRef<HTMLDivElement>(null)
  const valueRef = useRef(value)
  valueRef.current = value
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange

  const insert = (snippet: string) => {
    const ta = box.current?.querySelector('textarea') as HTMLTextAreaElement | null
    if (!ta) {
      onChangeRef.current(valueRef.current + snippet)
      return
    }
    ta.focus()
    insertTextAtPosition(ta, snippet)
    const next = ta.value
    const setter = Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value')?.set
    setter?.call(ta, next)
    ta.dispatchEvent(new Event('input', { bubbles: true }))
    onChangeRef.current(next)
  }

  useEffect(() => {
    onReady?.({ insert })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return (
    <div ref={box} data-color-mode="light" className="omni-md-editor" style={{ borderRadius: 0 }}>
      <MDEditor
        value={value}
        onChange={(v) => onChangeRef.current(v ?? '')}
        height={height}
        preview="live"
        highlightEnable={false}
        visibleDragbar
        components={{
          preview: (source) => (
            <div className="omni-body" dangerouslySetInnerHTML={{ __html: renderWithFigures(source || '') }} />
          ),
        }}
      />
    </div>
  )
}
