import { useEffect } from 'react'
import { Link } from 'react-router-dom'
import { posts, formatDate } from '../lib/posts'

export default function Blog() {
  useEffect(() => {
    document.title = 'Blog — Evans Kwasi'
  }, [])

  return (
    <section className="py-4 sm:py-8">
      <div className="mb-12">
        <h1 className="font-serif text-4xl sm:text-5xl font-normal">Blog</h1>
        <p className="text-sm text-black/60 mt-3 max-w-2xl">
          Notes on research, machine learning, and building technology for local languages.
        </p>
      </div>

      {posts.length === 0 ? (
        <p className="text-sm text-black/60">No posts yet. Check back soon.</p>
      ) : (
        <div className="max-w-4xl divide-y divide-black/10 border-t border-black/10">
          {posts.map((post) => (
            <article key={post.slug} className="py-8">
              {post.date && (
                <p className="text-xs uppercase tracking-widest text-black/50">{formatDate(post.date)}</p>
              )}
              <h2 className="font-serif text-2xl sm:text-3xl font-normal mt-2 leading-snug">
                <Link to={`/blog/${post.slug}`} className="hover:underline underline-offset-4">
                  {post.title}
                </Link>
              </h2>
              {post.summary && <p className="text-sm text-black/75 mt-2">{post.summary}</p>}
              <Link
                to={`/blog/${post.slug}`}
                className="inline-block mt-4 px-2.5 py-1 text-xs uppercase tracking-wider text-black/50 border border-black/20 rounded-sm hover:border-black hover:text-black transition-colors"
              >
                Read
              </Link>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}
