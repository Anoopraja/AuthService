// Central place to adapt the exact controller response envelopes.
// Accept raw objects/arrays or the common {data}, {developer}, {projects}, etc.
function unwrap(payload) {
  if (payload?.success === false) throw new Error(payload.message || 'The server rejected the request.')
  return payload?.data ?? payload
}
export function entity(payload, key) {
  const body = unwrap(payload)
  const result = body?.[key] ?? body
  if (!result || typeof result !== 'object' || Array.isArray(result) || !result.id) {
    throw new Error('Unexpected ' + key + ' response. Check src/api/contracts.js.')
  }
  return result
}
export function list(payload, key) {
  const body = unwrap(payload)
  const result = Array.isArray(body) ? body : body?.[key] ?? body?.rows
  if (!Array.isArray(result)) throw new Error('Unexpected ' + key + ' response. Check src/api/contracts.js.')
  return result
}
