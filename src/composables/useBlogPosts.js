const blogModules = import.meta.glob('@/content/blog/*.md', {
  query: '?raw',
  eager: true
})

function parseFrontmatter(raw) {
  const match = raw.match(/^---\n([\s\S]*?)\n---\n([\s\S]*)$/)
  if (!match) return { meta: {}, content: raw }

  const meta = {}
  match[1].split('\n').forEach(line => {
    const [key, ...rest] = line.split(':')
    if (key && rest.length) {
      let value = rest.join(':').trim()
      if ((value.startsWith('"') && value.endsWith('"')) ||
          (value.startsWith("'") && value.endsWith("'"))) {
        value = value.slice(1, -1)
      }
      meta[key.trim()] = value
    }
  })

  return { meta, content: match[2] }
}

export function useBlogPosts() {
  const posts = Object.entries(blogModules).map(([path, mod]) => {
    const slug = path.split('/').pop().replace('.md', '')
    const { meta, content } = parseFrontmatter(mod.default || mod)

    return {
      slug,
      title: meta.title || slug,
      date: meta.date || '',
      excerpt: meta.excerpt || '',
      image: meta.image || null,
      content
    }
  })

  posts.sort((a, b) => (b.date || '').localeCompare(a.date || ''))
  return { posts }
}

export function useBlogPost(slug) {
  const { posts } = useBlogPosts()
  return posts.find(p => p.slug === slug) || null
}
