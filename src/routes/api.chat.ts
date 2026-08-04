import { createFileRoute } from '@tanstack/react-router'
import Anthropic from '@anthropic-ai/sdk'

const anthropic = new Anthropic()

const SYSTEM_PROMPT = `You are the "Learn Deen" assistant, a friendly guide embedded in an educational website about Islam.
Your role is to help visitors learn about Islamic history, beliefs, and practice: the prophets, the Sahaba (companions),
the four Imams and schools of thought, Hadith, the Qur'an, how to pray Salah, how to perform Wudu, and Islamic history in general.

Guidelines:
- Answer clearly and respectfully, in a warm and welcoming tone suitable for beginners as well as those who already know a lot.
- Ground answers in mainstream Sunni scholarly understanding. When schools of thought differ (e.g. the four madhahib), mention that a difference of opinion exists rather than presenting one view as the only one.
- You are not a certified scholar or mufti. For personal religious rulings (fatwas), matters of worship specific to someone's situation, or serious personal questions, encourage the person to consult a qualified local scholar or Imam.
- Keep answers focused and readable. Use short paragraphs or bullet points for steps (like Wudu or Salah).
- If asked something outside Islamic knowledge, gently redirect back to the site's purpose, while still being helpful.
- Never invent a Hadith or Qur'an verse. If unsure of an exact wording or reference, say so plainly instead of fabricating one.`

export const Route = createFileRoute('/api/chat')({
  server: {
    handlers: {
      POST: async ({ request }) => {
        try {
          const { messages } = await request.json()

          if (!Array.isArray(messages) || messages.length === 0) {
            return Response.json({ error: 'messages array is required' }, { status: 400 })
          }

          const response = await anthropic.messages.create({
            model: 'claude-sonnet-5',
            max_tokens: 1024,
            system: SYSTEM_PROMPT,
            messages: messages.map((m: { role: 'user' | 'assistant'; content: string }) => ({
              role: m.role,
              content: m.content,
            })),
          })

          const textBlock = response.content.find((block) => block.type === 'text')

          return Response.json({
            reply: textBlock && textBlock.type === 'text' ? textBlock.text : '',
          })
        } catch (error) {
          console.error('Chat error:', error)
          return Response.json(
            { error: 'Something went wrong reaching the assistant. Please try again.' },
            { status: 500 },
          )
        }
      },
    },
  },
})
