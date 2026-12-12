export function getErrorMessage(error, fallback = 'Something went wrong. Please try again.') {
  const validationErrors = error?.response?.data?.errors
  if (Array.isArray(validationErrors) && validationErrors.length) {
    return validationErrors.map((item) => item.message || item.msg).filter(Boolean).join(' ')
  }

  if (error?.response?.data?.msg) return error.response.data.msg
  if (error?.response?.status === 403) return 'You do not have permission to do that.'
  if (error?.response?.status === 404) return 'That product could not be found or is not available to your account.'
  if (error?.code === 'ERR_NETWORK' || error?.code === 'ECONNABORTED') {
    return 'We could not reach the store right now. Check your connection and try again.'
  }
  return error?.message || fallback
}

export function decodeToken(token) {
  try {
    const payload = token.split('.')[1].replace(/-/g, '+').replace(/_/g, '/')
    const padded = payload.padEnd(Math.ceil(payload.length / 4) * 4, '=')
    const binary = window.atob(padded)
    const decoded = decodeURIComponent(
      Array.from(binary, (character) => `%${character.charCodeAt(0).toString(16).padStart(2, '0')}`).join(''),
    )
    return JSON.parse(decoded)
  } catch {
    return null
  }
}
