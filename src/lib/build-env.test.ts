import { mkdtempSync, rmSync, writeFileSync } from 'node:fs'
import { tmpdir } from 'node:os'
import { join } from 'node:path'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import viteConfig from '../../vite.config'

let emptyFolder: string

beforeEach(() => {
  emptyFolder = mkdtempSync(join(tmpdir(), 'mihasa-env-'))
  vi.spyOn(process, 'cwd').mockReturnValue(emptyFolder)
  vi.stubEnv('VITE_SUPABASE_URL', undefined)
  vi.stubEnv('VITE_SUPABASE_ANON_KEY', undefined)
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllEnvs()
  rmSync(emptyFolder, { recursive: true, force: true })
})

function build() {
  return viteConfig({ command: 'build', mode: 'production' })
}

function stubValidVariables() {
  vi.stubEnv('VITE_SUPABASE_URL', 'http://localhost:54321')
  vi.stubEnv('VITE_SUPABASE_ANON_KEY', 'anon-key')
}

describe('vite config', () => {
  it('fails the build and names both variables when neither is set', () => {
    expect(build).toThrow('VITE_SUPABASE_URL is missing; VITE_SUPABASE_ANON_KEY is missing')
  })

  it('builds when both variables are valid', () => {
    stubValidVariables()
    expect(build).not.toThrow()
  })

  it('builds from a .env.local file alone', () => {
    writeFileSync(
      join(emptyFolder, '.env.local'),
      'VITE_SUPABASE_URL=http://localhost:54321\nVITE_SUPABASE_ANON_KEY=anon-key\n',
    )
    expect(build).not.toThrow()
  })

  it('fails the build when the URL is malformed', () => {
    stubValidVariables()
    vi.stubEnv('VITE_SUPABASE_URL', 'not a url')
    expect(build).toThrow('VITE_SUPABASE_URL is malformed')
  })

  it('never stops the dev server', () => {
    expect(() => viteConfig({ command: 'serve', mode: 'development' })).not.toThrow()
  })
})
