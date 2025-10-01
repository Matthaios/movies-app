import { beforeAll, afterEach, afterAll, vi } from 'vitest'
import { server } from '../mocks/node'

// Set up test environment variables before any imports
process.env.TMDB_API_URL = 'https://api.themoviedb.org/3/'
process.env.TMDB_READ_ACCESS_TOKEN = 'test-token'

// Mock the env module to return our test values
vi.mock('../lib/env', () => ({
  env: {
    TMDB_API_URL: 'https://api.themoviedb.org/3/',
    TMDB_READ_ACCESS_TOKEN: 'test-token',
    NODE_ENV: 'test'
  }
}))

beforeAll(() => {
  console.log('Starting MSW server...')
  server.listen({
    onUnhandledRequest: 'warn'
  })
  console.log('MSW server started')
})

afterEach(() => {
  server.resetHandlers()
})

afterAll(() => {
  server.close()
})
