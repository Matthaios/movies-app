import { describe, it, expect, beforeEach } from 'vitest'
import { server } from '../../../mocks/node'
import { tmdb } from '../tmdb-client'

describe('Search API', () => {
  beforeEach(() => {
    server.resetHandlers()
  })

  it('should search movies successfully', async () => {
    const result = await tmdb('search/movie', {
      query: 'test',
      page: 1,
      include_adult: false
    })

    // Test that we get a valid response structure
    expect(result).toBeDefined()
    expect(result).toHaveProperty('page')
    expect(result).toHaveProperty('results')
    expect(result).toHaveProperty('total_pages')
    expect(result).toHaveProperty('total_results')
    expect(Array.isArray(result.results)).toBe(true)

    // Test that we get actual search results
    expect(result.results.length).toBeGreaterThan(0)
    expect(result.results[0]).toHaveProperty('id')
    expect(result.results[0]).toHaveProperty('title')
  })

})
