import '@/styles/index.css'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { isAppError } from '@/lib/app-error'

document.documentElement.classList.toggle(
  'dark',
  window.matchMedia('(prefers-color-scheme: dark)').matches,
)

function showStartupError(container: HTMLElement, error: unknown) {
  const heading = document.createElement('h1')
  heading.textContent = 'Mihasa could not start'
  const message = document.createElement('p')
  message.textContent = error instanceof Error ? error.message : String(error)
  container.replaceChildren(heading, message)
  if (isAppError(error) && error.fix) {
    const fix = document.createElement('p')
    fix.textContent = error.fix
    container.append(fix)
  }
  container.className = 'mx-auto max-w-xl space-y-3 p-8 text-text'
  heading.className = 'text-xl font-semibold text-danger'
}

async function start() {
  const container = document.getElementById('root')
  if (!container) {
    throw new Error('Missing #root element')
  }
  try {
    await import('@/lib/env')
  } catch (error) {
    showStartupError(container, error)
    return
  }
  const { App } = await import('@/app/App')
  createRoot(container).render(
    <StrictMode>
      <App />
    </StrictMode>,
  )
}

void start()
