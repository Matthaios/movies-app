import { describe, it, expect, beforeEach } from 'vitest'
import { server } from '../../../mocks/node'
import { tmdb } from '../tmdb-client'

describe('Providers API', () => {
  beforeEach(() => {
    server.resetHandlers()
  })

  it('should fetch watch providers successfully', async () => {
    const result = await tmdb('watch/providers/movie', {
      language: 'en-US',
      watch_region: 'US'
    })

    // Test that we get a valid response structure
    expect(result).toBeDefined()
    expect(result).toHaveProperty('results')
    expect(Array.isArray(result.results)).toBe(true)
    expect(result.results.length).toBeGreaterThan(0)

    // Test that we get actual provider data
    expect(result.results[0]).toHaveProperty('provider_name')
    expect(result.results[0]).toHaveProperty('provider_id')
  })

})
