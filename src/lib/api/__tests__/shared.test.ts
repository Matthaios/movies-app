import { describe, it, expect, beforeEach, vi } from 'vitest'
import { server } from '../../../mocks/node'
import { tmdb } from '../tmdb-client'
import { TMDBApiError } from '../../errors'

describe('TMDB Client Shared Functionality', () => {
  beforeEach(() => {
    server.resetHandlers()
  })

  describe('Request Formation', () => {
    it('should handle requests with parameters', async () => {
      const params = {
        sort_by: 'popularity.desc',
        include_adult: false,
        page: 1,
        'primary_release_date.lte': '2024-12-31'
      }

      const result = await tmdb('discover/movie', params)

      // Test that we get a valid response
      expect(result).toBeDefined()
      expect(result).toHaveProperty('page')
      expect(result).toHaveProperty('results')
      expect(result).toHaveProperty('total_pages')
      expect(result).toHaveProperty('total_results')
    })

    it('should handle requests without parameters', async () => {
      const result = await tmdb('movie/123', null)

      // Test that we get a valid response
      expect(result).toBeDefined()
      expect(result).toHaveProperty('id', 123)
    })
  })

  describe('Error Handling', () => {
    it('should re-throw existing TMDBApiError instances', async () => {
      const originalError = new TMDBApiError('Original error', 400, 'test-endpoint')

      const originalFetch = global.fetch
      global.fetch = vi.fn().mockRejectedValue(originalError)

      try {
        await tmdb('movie/123/credits', null)
      } catch (error) {
        // Test that the error is properly re-thrown
        expect(error).toBe(originalError)
        expect(error).toBeInstanceOf(TMDBApiError)
      } finally {
        global.fetch = originalFetch
      }
    })
  })
})
