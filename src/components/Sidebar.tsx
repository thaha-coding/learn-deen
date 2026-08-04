import { Link } from '@tanstack/react-router'
import { allPosts } from 'content-collections'

const CATEGORY_ORDER = ['Basics', 'Prophets', 'Sahaba', 'Scholars', 'Hadith', 'Worship', 'History']

export default function Sidebar({ onNavigate }: { onNavigate?: () => void }) {
  const categories = Array.from(new Set(allPosts.flatMap((p) => p.categories))).sort(
    (a, b) => CATEGORY_ORDER.indexOf(a) - CATEGORY_ORDER.indexOf(b),
  )

  return (
    <nav className="flex h-full flex-col gap-6 overflow-y-auto px-5 py-6">
      <Link to="/" onClick={onNavigate} className="flex items-center gap-2 px-1">
        <span className="text-2xl">☪️</span>
        <span className="text-lg font-bold tracking-tight text-white">Learn Deen</span>
      </Link>

      <div className="space-y-6">
        {categories.map((category) => (
          <div key={category}>
            <p className="mb-2 px-1 text-xs font-semibold uppercase tracking-wider text-emerald-300/80">
              {category}
            </p>
            <ul className="space-y-0.5">
              {allPosts
                .filter((p) => p.categories.includes(category))
                .map((post) => (
                  <li key={post._meta.path}>
                    <Link
                      to={`/posts/${post.slug}`}
                      onClick={onNavigate}
                      className="block rounded-lg px-3 py-1.5 text-sm text-emerald-50/90 hover:bg-emerald-800/60 hover:text-white"
                      activeProps={{ className: 'bg-emerald-800 text-white' }}
                    >
                      {post.title}
                    </Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </div>
    </nav>
  )
}
