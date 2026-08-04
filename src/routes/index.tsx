import { createFileRoute } from '@tanstack/react-router'

import { allPosts } from 'content-collections'

import TopicGrid from '@/components/TopicGrid'

export const Route = createFileRoute('/')({
  component: App,
})

function App() {
  return (
    <div>
      <div className="border-b border-emerald-900/10 bg-gradient-to-b from-emerald-50 to-stone-50 px-4 py-14 text-center md:py-20">
        <p className="text-sm font-semibold uppercase tracking-widest text-emerald-700">
          Assalamu Alaikum
        </p>
        <h1 className="mx-auto mt-3 max-w-2xl text-4xl font-bold text-emerald-950 md:text-5xl">
          Learn Deen
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-stone-600">
          A clear, beginner-friendly home for learning Islam — who the prophets and Sahaba were, what the four
          Imams taught, how to pray and perform Wudu, and the history and Hadith behind it all. Browse a topic on
          the left, or ask the chat assistant in the corner.
        </p>
      </div>
      <TopicGrid title="Explore the Topics" posts={allPosts} />
    </div>
  )
}
