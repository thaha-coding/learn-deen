import { HeadContent, Scripts, createRootRoute } from '@tanstack/react-router'
import { useState } from 'react'

import Sidebar from '@/components/Sidebar'
import ChatWidget from '@/components/ChatWidget'

import '../styles.css'

export const Route = createRootRoute({
  head: () => ({
    meta: [
      {
        charSet: 'utf-8',
      },
      {
        name: 'viewport',
        content: 'width=device-width, initial-scale=1',
      },
      {
        title: 'Learn Deen — Learn Islam: Prophets, Sahaba, Hadith & Worship',
      },
      {
        name: 'description',
        content:
          'A learning hub for Islam — the prophets, the Sahaba, the four Imams, Hadith, history, and how to pray and perform Wudu — with a built-in AI assistant.',
      },
    ],
  }),
  shellComponent: RootDocument,
})

function RootDocument({ children }: { children: React.ReactNode }) {
  const [mobileNavOpen, setMobileNavOpen] = useState(false)

  return (
    <html lang="en">
      <head>
        <HeadContent />
      </head>
      <body className="min-h-screen bg-stone-50 text-stone-900">
        <div className="flex min-h-screen">
          <aside className="hidden w-64 shrink-0 bg-emerald-900 md:block">
            <Sidebar />
          </aside>

          {mobileNavOpen && (
            <div className="fixed inset-0 z-40 flex md:hidden">
              <div className="w-72 bg-emerald-900">
                <Sidebar onNavigate={() => setMobileNavOpen(false)} />
              </div>
              <div
                className="flex-1 bg-black/40"
                onClick={() => setMobileNavOpen(false)}
              />
            </div>
          )}

          <div className="flex min-w-0 flex-1 flex-col">
            <header className="flex items-center justify-between border-b border-stone-200 bg-white px-4 py-3 md:hidden">
              <span className="text-lg font-bold text-emerald-900">☪️ Learn Deen</span>
              <button
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open menu"
                className="rounded-lg border border-stone-200 px-3 py-1.5 text-sm font-medium text-emerald-900"
              >
                Topics ☰
              </button>
            </header>

            <main className="flex-1">{children}</main>

            <footer className="border-t border-stone-200 px-6 py-6 text-center text-xs text-stone-500">
              Learn Deen — a learning resource on Islam. For personal religious rulings, please consult a qualified
              scholar.
            </footer>
          </div>
        </div>

        <ChatWidget />
        <Scripts />
      </body>
    </html>
  )
}
