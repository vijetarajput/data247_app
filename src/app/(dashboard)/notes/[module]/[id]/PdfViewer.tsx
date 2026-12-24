'use client'

import { useEffect, useRef, useState } from 'react'
import type { PDFDocumentProxy } from 'pdfjs-dist'

/** Draws the PDF on the page, because phone browsers do not show embedded PDFs. */
export default function PdfViewer({ url }: { url: string }) {
  const [doc, setDoc] = useState<PDFDocumentProxy | null>(null)
  const [failed, setFailed] = useState(false)

  useEffect(() => {
    let cancelled = false
    let destroy: (() => void) | undefined

    async function load() {
      const pdfjs = await import('pdfjs-dist')
      if (cancelled) return
      pdfjs.GlobalWorkerOptions.workerSrc = new URL(
        'pdfjs-dist/build/pdf.worker.min.mjs',
        import.meta.url
      ).toString()
      const task = pdfjs.getDocument({ url })
      destroy = () => void task.destroy()
      const loaded = await task.promise
      if (!cancelled) setDoc(loaded)
    }

    load().catch(() => {
      if (!cancelled) setFailed(true)
    })
    return () => {
      cancelled = true
      destroy?.()
    }
  }, [url])

  if (failed) {
    return (
      <p role="alert" className="bg-white rounded-xl border border-line p-8 text-muted">
        This note could not be shown here. Use “Open PDF” above.
      </p>
    )
  }
  if (!doc) {
    return (
      <p role="status" className="bg-white rounded-xl border border-line p-8 text-muted">
        Loading note…
      </p>
    )
  }
  return (
    <div className="space-y-4">
      {Array.from({ length: doc.numPages }, (_, i) => (
        <PdfPage key={i} doc={doc} number={i + 1} />
      ))}
    </div>
  )
}

/** Renders a page only when it is near the screen, to stay light on small phones. */
function PdfPage({ doc, number }: { doc: PDFDocumentProxy; number: number }) {
  const canvasRef = useRef<HTMLCanvasElement>(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    let cancelled = false
    let cancelRender: (() => void) | undefined

    async function render(target: HTMLCanvasElement) {
      const page = await doc.getPage(number)
      if (cancelled) return
      const base = page.getViewport({ scale: 1 })
      const pixels = target.clientWidth * Math.min(window.devicePixelRatio || 1, 2)
      const viewport = page.getViewport({ scale: pixels / base.width })
      target.width = viewport.width
      target.height = viewport.height
      target.style.aspectRatio = `${viewport.width} / ${viewport.height}`
      const task = page.render({ canvas: target, viewport })
      cancelRender = () => task.cancel()
      await task.promise
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((e) => e.isIntersecting)) return
        observer.disconnect()
        render(canvas).catch(() => {})
      },
      // The margin counts from the box that scrolls, not from the window.
      { root: canvas.closest('.scroll-box'), rootMargin: '800px' }
    )
    observer.observe(canvas)
    return () => {
      cancelled = true
      observer.disconnect()
      cancelRender?.()
    }
  }, [doc, number])

  return (
    <canvas
      ref={canvasRef}
      role="img"
      aria-label={`Page ${number} of ${doc.numPages}`}
      className="block w-full bg-white rounded-xl border border-line"
      style={{ aspectRatio: '210 / 297' }}
    />
  )
}
