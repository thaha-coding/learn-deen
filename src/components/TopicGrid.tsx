import { Link } from '@tanstack/react-router'

import { type Post } from 'content-collections'

const CATEGORY_ORDER = ['Basics', 'Prophets', 'Sahaba', 'Scholars', 'Hadith', 'Worship', 'History']

const CATEGORY_ICON: Record<string, string> = {
  Basics: '🕌',
  Prophets: '📖',
  Sahaba: '🤝',
  Scholars: '⚖️',
  Hadith: '📜',
  Worship: '🤲',
  History: '🏛️',
}

export default function TopicGrid({ title, posts }: { title: string; posts: Post[] }) {
  const categories = Array.from(new Set(posts.flatMap((p) => p.categories))).sort(
    (a, b) => CATEGORY_ORDER.indexOf(a) - CATEGORY_ORDER.indexOf(b),
  )

  return (
    <div className="mx-auto max-w-5xl px-4 py-10 md:py-16">
      <h1 className="text-3xl font-bold text-emerald-900 md:text-4xl">{title}</h1>

      <div className="mt-12 space-y-12">
        {categories.map((category) => (
          <section key={category}>
            <h2 className="mb-4 flex items-center gap-2 text-xl font-semibold text-emerald-900">
              <span>{CATEGORY_ICON[category] ?? '•'}</span>
              {category}
            </h2>
            <div className="grid gap-4 sm:grid-cols-2">
              {posts
                .filter((post) => post.categories.includes(category))
                .map((post) => (
                  <Link
                    to={`/posts/${post.slug}`}
                    key={post._meta.path}
                    className="group block rounded-xl border border-stone-200 bg-white p-5 shadow-sm transition hover:-translate-y-0.5 hover:border-emerald-300 hover:shadow-md"
                  >
                    <h3 className="font-semibold text-stone-900 group-hover:text-emerald-800">
                      {post.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-stone-600">{post.summary}</p>
                  </Link>
                ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
