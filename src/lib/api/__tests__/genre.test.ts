import { describe, it, expect, beforeEach } from 'vitest'
import { server } from '../../../mocks/node'
import { tmdb } from '../tmdb-client'

describe('Genre API', () => {
  beforeEach(() => {
    server.resetHandlers()
  })

  it('should fetch movie genres successfully', async () => {
    const result = await tmdb('genre/movie/list', { language: 'en-US' })

    // Test that we get a valid response structure
    expect(result).toBeDefined()
    expect(result).toHaveProperty('genres')
    expect(Array.isArray(result.genres)).toBe(true)
    expect(result.genres.length).toBeGreaterThan(0)

    // Test that we get actual genre data
    expect(result.genres[0]).toHaveProperty('id')
    expect(result.genres[0]).toHaveProperty('name')
  })

})
