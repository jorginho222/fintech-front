// The backend runs Xdebug with `start_with_request=trigger`; Xdebug 3 reads the trigger from
// GET/POST/COOKIE (not headers), so it travels in the query string for every method.
export const XDEBUG_TRIGGER_PARAM = 'XDEBUG_TRIGGER=1'

export function withXdebugTrigger(url: string, enabled: boolean): string {
  if (!enabled) {
    return url
  }

  return `${url}${url.includes('?') ? '&' : '?'}${XDEBUG_TRIGGER_PARAM}`
}
