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
