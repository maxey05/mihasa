export interface AppErrorDetails {
  code: string
  message: string
  fix?: string
  cause?: unknown
}

export interface AppError extends Error, AppErrorDetails {}

export function createAppError({ code, message, fix, cause }: AppErrorDetails): AppError {
  const error = new Error(message, { cause }) as AppError
  error.name = 'AppError'
  error.code = code
  if (fix !== undefined) {
    error.fix = fix
  }
  return error
}

export function isAppError(value: unknown): value is AppError {
  return value instanceof Error && value.name === 'AppError' && 'code' in value
}
