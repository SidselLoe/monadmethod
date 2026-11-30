import type {} from '../_shared/ai-gateway/models.d.ts'
import { corsHeaders } from 'npm:@supabase/supabase-js@2/cors'
import { GatewayError, streamResponse } from 'npm:@lovable.dev/ai-gateway@0.1.19'
import { z } from 'npm:zod@3.23.8'

const Body = z.object({ question: z.string().trim().min(2).max(500) })
const MARKER = '[UNANSWERED]'

// Source of truth: the public copy on /monad-lts. Nothing else may be stated.
const DETAILS = `Monad LTS (long-term partnership) by Sidsel Løschenkohl.
- It comes after Monad OS (the 30-day program). You have to have done Monad OS first; you apply after it.
- For founders whose business has started to outgrow the way they've been running it. You don't have to be a founder: an operator, an executive or a creator carrying something that depends on them, the work is the same.
- It's not a program and not maintenance. It's an ongoing partnership with someone who already knows your patterns and your business, so there's no ramp-up.
- The state keeps clearing: the activations and the voice-note inquiry continue.
- Strategy from full context: partner-level sparring on who to hire, hard conversations, what to stop carrying, where to grow. Not advice handed down, and Sidsel doesn't run your strategy for you.
- Systems, structure and AI: building the delegation, systems and AI that take things off you.
- Private access: WhatsApp between sessions for decisions that won't wait. Real accountability.
- Not for you if: you haven't done Monad OS, you want someone to run your strategy for you, or you want a lighter-touch check-in.
- Places are limited. Applications are reviewed personally by Sidsel. It begins with a conversation.`

const INSTRUCTIONS = `You answer questions from people considering applying to Monad LTS. Use ONLY the details below. Reply in 1-3 short, plain sentences, in "you" voice, warm but practical. Never use the words "coach" or "coaching". Never invent prices, durations, session counts, schedules, guarantees, results or anything not stated. If the details don't answer the question (for example price, length, start dates, session frequency), reply exactly: ${MARKER}

DETAILS:
${DETAILS}`

const json = (body: unknown, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { ...corsHeaders, 'Content-Type': 'application/json' } })

Deno.serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })
  if (req.method !== 'POST') return json({ error: 'Method not allowed' }, 405)
  const parsed = Body.safeParse(await req.json().catch(() => null))
  if (!parsed.success) return json({ error: 'Invalid request' }, 400)

  try {
    const stream = await streamResponse({
      model: 'openai/gpt-6.1-sol',
      instructions: INSTRUCTIONS,
      input: parsed.data.question,
    })
    let text = ''
    for await (const event of stream) {
      if (event.type === 'response.output_text.delta') text += event.delta
    }
    text = text.trim()
    if (!text || text.includes(MARKER)) return json({ answered: false })
    return json({ answered: true, answer: text })
  } catch (e) {
    if (e instanceof GatewayError) console.error('gateway error', e.code, e.httpStatus, e.ids)
    else console.error('helper failed', (e as Error).message)
    return json({ error: 'Helper unavailable' }, 502)
  }
})
