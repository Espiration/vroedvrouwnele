import faqRaw from '@/content/faq.md?raw'
import { renderMarkdown } from './useMarkdown.js'

export function useFaq() {
  const sections = faqRaw.split(/^## /m).filter(Boolean)

  const items = sections.map(section => {
    const [question, ...rest] = section.split('\n')
    const answer = renderMarkdown(rest.join('\n').trim())
    return { question: question.trim(), answer }
  })

  return { items }
}
