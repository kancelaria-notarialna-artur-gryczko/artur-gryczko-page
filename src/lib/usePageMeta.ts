import { useEffect } from 'react'
import { office } from '../content/office.ts'

export function usePageMeta({ title, description }: { title: string | null; description: string }) {
  useEffect(() => {
    document.title = title ? `${title} | ${office.name}` : office.name
    document.querySelector('meta[name="description"]')?.setAttribute('content', description)
  }, [title, description])
}
