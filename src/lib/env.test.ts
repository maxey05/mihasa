import { describe, expect, it } from 'vitest'
import { isAppError } from '@/lib/app-error'
import { parseEnv } from '@/lib/parse-env'

const validSource = {
  VITE_SUPABASE_URL: 'http://localhost:54321',
  VITE_SUPABASE_ANON_KEY: 'anon-key',
}

function catchError(source: Record<string, unknown>) {
  try {
    parseEnv(source)
  } catch (error) {
    return error
  }
  return undefined
}

describe('parseEnv', () => {
  it('returns the two public variables when both are valid', () => {
    expect(parseEnv({ ...validSource, VITE_OTHER: 'ignored' })).toEqual(validSource)
  })

  it('names VITE_SUPABASE_URL when it is missing', () => {
    const error = catchError({ VITE_SUPABASE_ANON_KEY: 'anon-key' })
    expect(isAppError(error)).toBe(true)
    expect(error).toMatchObject({ code: 'ENV_INVALID' })
    expect((error as Error).message).toContain('VITE_SUPABASE_URL is missing')
  })

  it('names VITE_SUPABASE_ANON_KEY when it is missing', () => {
    const error = catchError({ VITE_SUPABASE_URL: validSource.VITE_SUPABASE_URL })
    expect((error as Error).message).toContain('VITE_SUPABASE_ANON_KEY is missing')
  })

  it('treats an empty anon key as malformed', () => {
    const error = catchError({ ...validSource, VITE_SUPABASE_ANON_KEY: '' })
    expect((error as Error).message).toContain('VITE_SUPABASE_ANON_KEY is malformed')
  })

  it('rejects a URL that is not a URL', () => {
    const error = catchError({ ...validSource, VITE_SUPABASE_URL: 'not a url' })
    expect((error as Error).message).toContain('VITE_SUPABASE_URL is malformed')
  })

  it('tells the user to copy .env.example in the fix', () => {
    const error = catchError({})
    expect(error).toMatchObject({ fix: expect.stringContaining('.env.example') })
  })
})
