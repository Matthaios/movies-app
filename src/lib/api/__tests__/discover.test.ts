import { beforeEach, describe, expect, it } from 'vitest'
import { server } from '../../../mocks/node'
import { tmdb } from '../tmdb-client'

describe('Discover API', () => {
  beforeEach(() => {
    server.resetHandlers()
  })

  it('should fetch movies with discover parameters', async () => {
    const params = {
      sort_by: 'popularity.desc',
      include_adult: false,
      page: 1,
    }

    const result = await tmdb('discover/movie', params)

    // Test that we get a valid response structure
    expect(result).toBeDefined()
    expect(result).toHaveProperty('page')
    expect(result).toHaveProperty('results')
    expect(result).toHaveProperty('total_pages')
    expect(result).toHaveProperty('total_results')
    expect(Array.isArray(result.results)).toBe(true)

    // Test that we get actual movie data
    expect(result.results.length).toBeGreaterThan(0)
    expect(result.results[0]).toHaveProperty('id')
    expect(result.results[0]).toHaveProperty('title')
  })

  it('should handle empty results', async () => {
    // Test with a query that should return no results
    const result = await tmdb('discover/movie', {
      page: 1,
      with_genres: '999999' // Non-existent genre ID
    })

    // Test that we get a valid response structure even with no results
    expect(result).toBeDefined()
    expect(result).toHaveProperty('page')
    expect(result).toHaveProperty('results')
    expect(result).toHaveProperty('total_pages')
    expect(result).toHaveProperty('total_results')
    expect(Array.isArray(result.results)).toBe(true)
    expect(result.results.length).toBe(0)
  })
})

