import { afterEach, expect, it, vi } from 'vitest'
import { logger } from '~/logger'

it('logger', () => {
  expect(logger).toHaveProperty('info')
})

afterEach(() => {
  vi.restoreAllMocks()
  vi.unstubAllGlobals()
})

it('logs all arguments even when the browser blocks audio', async () => {
  const { default: log } = await import('~/index')
  const output = vi.spyOn(console, 'log').mockImplementation(() => {})
  const play = vi.fn().mockRejectedValue(new Error('Autoplay blocked'))
  vi.stubGlobal('Audio', class {
    play = play
  })
  log('done', 42)
  expect(output).toHaveBeenCalledWith('done', 42)
  expect(play).toHaveBeenCalledOnce()
})

it('logs without audio or Node globals in a worker', async () => {
  const { default: log } = await import('~/index')
  const output = vi.spyOn(console, 'log').mockImplementation(() => {})
  vi.stubGlobal('Audio', undefined)
  vi.stubGlobal('process', undefined)
  try {
    log('worker ready')
  }
  finally {
    vi.unstubAllGlobals()
  }
  expect(output).toHaveBeenCalledWith('worker ready')
})
