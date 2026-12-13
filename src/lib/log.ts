type LogLevel = 'debug' | 'info' | 'warn' | 'error'

function write(level: LogLevel, message: string, details?: unknown) {
  const prefix = `[${level}] ${message}`
  if (details === undefined) {
    console[level](prefix)
  } else {
    console[level](prefix, details)
  }
}

export const log = {
  debug: (message: string, details?: unknown) => write('debug', message, details),
  info: (message: string, details?: unknown) => write('info', message, details),
  warn: (message: string, details?: unknown) => write('warn', message, details),
  error: (message: string, details?: unknown) => write('error', message, details),
}
