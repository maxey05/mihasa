import { z } from 'zod'
import { createAppError } from '@/lib/app-error'

const envSchema = z.object({
  VITE_SUPABASE_URL: z.url({ protocol: /^https?$/ }),
  VITE_SUPABASE_ANON_KEY: z.string().min(1),
})

export type Env = z.infer<typeof envSchema>

export function parseEnv(source: Record<string, unknown>): Env {
  const picked = {
    VITE_SUPABASE_URL: source.VITE_SUPABASE_URL,
    VITE_SUPABASE_ANON_KEY: source.VITE_SUPABASE_ANON_KEY,
  }
  const result = envSchema.safeParse(picked)
  if (result.success) {
    return result.data
  }
  const problems = result.error.issues.map((issue) => {
    const name = String(issue.path[0])
    const isMissing = picked[name as keyof typeof picked] === undefined
    return `${name} is ${isMissing ? 'missing' : 'malformed'}`
  })
  throw createAppError({
    code: 'ENV_INVALID',
    message: `Invalid environment: ${problems.join('; ')}.`,
    fix: 'Copy .env.example to .env.local and fill in VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.',
    cause: result.error,
  })
}

export const env = parseEnv(import.meta.env)
