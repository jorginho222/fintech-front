import { describe, expect, it } from 'vitest'

import { withXdebugTrigger } from '@/shared/api/xdebug-trigger'

describe('withXdebugTrigger', () => {
  it('leaves the URL untouched when disabled', () => {
    expect(withXdebugTrigger('/api/v1/me', false)).toBe('/api/v1/me')
  })

  it('starts a query string when the URL has none', () => {
    expect(withXdebugTrigger('/api/v1/me', true)).toBe('/api/v1/me?XDEBUG_TRIGGER=1')
  })

  it('appends to an existing query string', () => {
    expect(withXdebugTrigger('/api/v1/credit_requests?page=2', true)).toBe(
      '/api/v1/credit_requests?page=2&XDEBUG_TRIGGER=1',
    )
  })
})
