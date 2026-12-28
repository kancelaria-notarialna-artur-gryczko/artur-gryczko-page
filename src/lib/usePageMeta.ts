import { useEffect } from 'react'
import { fullTitle } from '../content/pages.ts'

export function usePageMeta({ title, description }: { title: string | null; description: string }) {
  useEffect(() => {
    document.title = fullTitle(title)
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
