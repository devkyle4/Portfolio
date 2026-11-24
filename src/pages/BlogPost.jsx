import { useEffect } from 'react'
import { Link, useParams } from 'react-router-dom'
import { getPost, formatDate } from '../lib/posts'
import NotFound from './NotFound'

export default function BlogPost() {
  const { slug } = useParams()
  const post = getPost(slug)

  useEffect(() => {
    if (post) document.title = `${post.title} — Evans Kwasi`
  }, [post])

  if (!post) return <NotFound />

  return (
    <article className="py-4 sm:py-8 max-w-3xl">
      <Link
        to="/blog"
        className="text-xs uppercase tracking-widest text-black/50 hover:text-black transition-colors"
      >
        ← All posts
      </Link>
      <header className="mt-8 mb-10">
        {post.date && (
          <p className="text-xs uppercase tracking-widest text-black/50">{formatDate(post.date)}</p>
        )}
        <h1 className="font-serif text-4xl sm:text-5xl font-normal mt-3 leading-tight">{post.title}</h1>
      </header>
      {/* Posts are your own Markdown files from src/posts, so rendering their HTML is safe. */}
      <div className="post-body" dangerouslySetInnerHTML={{ __html: post.html }} />
    </article>
  )
}
