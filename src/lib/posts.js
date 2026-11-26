import { Marked } from 'marked'

// Each post is a folder: src/posts/my-post/index.md, with its images alongside.
// The folder name is the slug, so that post lives at /blog/my-post.
const files = import.meta.glob('../posts/*/index.md', {
  query: '?raw',
  import: 'default',
  eager: true,
})

// Images anywhere under src/posts, mapped to their final built URL so Vite bundles and fingerprints them.
const images = import.meta.glob('../posts/**/*.{png,jpg,jpeg,webp,avif,gif,svg,PNG,JPG,JPEG,WEBP,AVIF,GIF,SVG}', {
  query: '?url',
  import: 'default',
  eager: true,
})

function parseFrontmatter(raw) {
  const match = raw.match(/^---\r?\n([\s\S]*?)\r?\n---\r?\n?([\s\S]*)$/)
  if (!match) return { data: {}, body: raw }
  const data = {}
  for (const line of match[1].split(/\r?\n/)) {
    const i = line.indexOf(':')
    if (i === -1) continue
    const key = line.slice(0, i).trim()
    const value = line.slice(i + 1).trim().replace(/^["']|["']$/g, '')
    if (key) data[key] = value
  }
  return { data, body: match[2] }
}

// Resolves "./photo.jpg" or "images/photo.jpg" against the post's folder, e.g. "../posts/my-post/photo.jpg".
function resolvePath(baseDir, href) {
  const parts = baseDir.split('/')
  for (const segment of href.split('/')) {
    if (segment === '' || segment === '.') continue
    if (segment === '..') parts.pop()
    else parts.push(segment)
  }
  return parts.join('/')
}

function isRelative(href) {
  return !/^([a-z][a-z0-9+.-]*:|\/|#)/i.test(href)
}

function renderMarkdown(body, baseDir) {
  const marked = new Marked({
    walkTokens(token) {
      if (token.type !== 'image' || !isRelative(token.href)) return
      let href = token.href
      try {
        href = decodeURI(href)
      } catch {
        // leave malformed escapes as written
      }
      const url = images[resolvePath(baseDir, href)]
      if (url) token.href = url
      else if (import.meta.env.DEV) console.warn(`[blog] image not found: "${token.href}" in ${baseDir}`)
    },
  })
  return marked.parse(body).replace(/<img /g, '<img loading="lazy" ')
}

export const posts = Object.entries(files)
  .map(([path, raw]) => {
    const slug = path.split('/').at(-2)
    const baseDir = path.slice(0, path.lastIndexOf('/'))
    const { data, body } = parseFrontmatter(raw)
    return {
      slug,
      title: data.title || slug,
      summary: data.summary || '',
      draft: data.draft === 'true',
      html: renderMarkdown(body, baseDir),
    }
  })
  .filter((post) => !post.draft)
  .sort((a, b) => a.title.localeCompare(b.title))

export function getPost(slug) {
  return posts.find((post) => post.slug === slug)
}
