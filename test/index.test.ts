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

it('plays a complete WAV and restarts it for repeated calls', async () => {
  vi.resetModules()
  const { default: log } = await import('~/index')
  vi.spyOn(console, 'log').mockImplementation(() => {})
  const play = vi.fn().mockResolvedValue(undefined)
  const audio = { play, currentTime: 1, src: '' }
  vi.stubGlobal('Audio', class {
    constructor(src: string) {
      audio.src = src
      return audio
    }
  })
  log('one')
  log('two')
  const wav = atob(audio.src.split(',')[1])
  const view = new DataView(Uint8Array.from(wav, char => char.charCodeAt(0)).buffer)
  expect(wav.slice(0, 4)).toBe('RIFF')
  expect(view.getUint32(4, true)).toBe(wav.length - 8)
  expect(view.getUint32(40, true)).toBe(wav.length - 44)
  expect(audio.currentTime).toBe(0)
  expect(play).toHaveBeenCalledTimes(2)
})
