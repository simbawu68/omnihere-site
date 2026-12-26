import { useEffect, useRef } from 'react'
import Vditor from 'vditor'
import 'vditor/dist/index.css'

/**
 * Typora-style (IR mode) Markdown editor wrapper.
 * Uncontrolled: set initial content via `initial`; changes flow out through onChange;
 * the parent gets the Vditor instance via onReady (for insertValue at cursor).
 */
export default function MdEditor({
  initial,
  onChange,
  onReady,
  height = 480,
  placeholder,
}: {
  initial: string
  onChange: (v: string) => void
  onReady: (v: Vditor) => void
  height?: number
  placeholder?: string
}) {
  const box = useRef<HTMLDivElement>(null)
  const onChangeRef = useRef(onChange)
  onChangeRef.current = onChange
  const onReadyRef = useRef(onReady)
  onReadyRef.current = onReady

  useEffect(() => {
    if (!box.current) return
    let v: Vditor | undefined
    v = new Vditor(box.current, {
      mode: 'ir', // instant rendering, like Typora — no split pane to misalign
      lang: 'zh_CN',
      cdn: '/vditor',
      height,
      minHeight: 300,
      cache: { enable: false },
      placeholder,
      value: initial,
      input: (val: string) => onChangeRef.current(val),
      after: () => {
        if (v) onReadyRef.current(v)
      },
      toolbar: [
        'headings',
        'bold',
        'italic',
        'strike',
        '|',
        'link',
        'quote',
        '|',
        'list',
        'ordered-list',
        'check',
        '|',
        'code',
        'inline-code',
        'table',
        'hr',
        '|',
        'undo',
        'redo',
        '|',
        'preview',
        'fullscreen',
      ],
      toolbarConfig: { pin: true },
      preview: { delay: 300 },
    }) as unknown as Vditor
    return () => {
      try {
        v?.destroy()
      } catch {
        // ignore teardown errors
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return <div ref={box} />
}
