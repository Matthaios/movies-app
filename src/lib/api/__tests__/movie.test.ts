import { describe, it, expect, beforeEach } from 'vitest'
import { server } from '../../../mocks/node'
import { tmdb } from '../tmdb-client'

describe('Movie API', () => {
  beforeEach(() => {
    server.resetHandlers()
  })

  it('should fetch movie details', async () => {
    const result = await tmdb('movie/123', null)

    // Test that we get a valid movie response
    expect(result).toBeDefined()
    expect(result).toHaveProperty('id', 123)
    expect(result).toHaveProperty('title')
    expect(result).toHaveProperty('overview')
    expect(result).toHaveProperty('genres')
    expect(Array.isArray(result.genres)).toBe(true)
  })

  it('should fetch movie credits', async () => {
    const result = await tmdb('movie/123/credits', null)

    // Test that we get a valid credits response
    expect(result).toBeDefined()
    expect(result).toHaveProperty('id', 123)
    expect(result).toHaveProperty('cast')
    expect(result).toHaveProperty('crew')
    expect(Array.isArray(result.cast)).toBe(true)
    expect(Array.isArray(result.crew)).toBe(true)

    // Test that we get actual cast and crew data
    expect(result.cast.length).toBeGreaterThan(0)
    expect(result.crew.length).toBeGreaterThan(0)
    expect(result.cast[0]).toHaveProperty('name')
    expect(result.crew[0]).toHaveProperty('name')
  })

})