import { createFileRoute, Link } from '@tanstack/react-router'
import { marked } from 'marked'

import { allPosts } from 'content-collections'

export const Route = createFileRoute('/posts/$slug')({
  loader: async ({ params }) => {
    const post = allPosts.find((post) => post.slug === params.slug)
    if (!post) {
      throw new Error('Post not found')
    }
    return post
  },
  component: RouteComponent,
})

function RouteComponent() {
  const post = Route.useLoaderData()

  return (
    <div className="mx-auto max-w-3xl px-4 py-10 md:py-14">
      <Link to="/" className="text-sm font-medium text-emerald-700 hover:underline">
        ← All topics
      </Link>

      <div className="mt-4 flex flex-wrap gap-2">
        {post.categories.map((category) => (
          <span
            key={category}
            className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-medium text-emerald-800"
          >
            {category}
          </span>
        ))}
      </div>

      <h1 className="mt-4 text-3xl font-bold text-emerald-950 md:text-4xl">{post.title}</h1>
      <p className="mt-3 text-stone-600">{post.summary}</p>

      <div
        className="prose prose-emerald mt-8 max-w-none prose-headings:text-emerald-900 prose-a:text-emerald-700"
        dangerouslySetInnerHTML={{ __html: marked(post.content) }}
      />
    </div>
  )
}
