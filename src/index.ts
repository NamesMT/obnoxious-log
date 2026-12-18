// 100 ms of mono, unsigned 8-bit PCM with a short fade at each end.
function beepUrl() {
  const rate = 8000
  const samples = rate / 10
  const bytes = new Uint8Array(44 + samples)
  const header = new DataView(bytes.buffer)
  const encoder = new TextEncoder()
  bytes.set(encoder.encode('RIFF'))
  header.setUint32(4, bytes.length - 8, true)
  bytes.set(encoder.encode('WAVEfmt '), 8)
  header.setUint32(16, 16, true)
  header.setUint16(20, 1, true)
  header.setUint16(22, 1, true)
  header.setUint32(24, rate, true)
  header.setUint32(28, rate, true)
  header.setUint16(32, 1, true)
  header.setUint16(34, 8, true)
  bytes.set(encoder.encode('data'), 36)
  header.setUint32(40, samples, true)
  for (let i = 0; i < samples; i++) {
    const gain = Math.min(1, i / 40, (samples - 1 - i) / 40)
    bytes[44 + i] = Math.round(128 + 127 * gain * Math.sin(2 * Math.PI * 880 * i / rate))
  }
  return `data:audio/wav;base64,${btoa(String.fromCharCode(...bytes))}`
}

let beepCache: HTMLAudioElement
function playBeep() {
  if (typeof Audio !== 'undefined') {
    try {
      if (!beepCache) {
        beepCache = new Audio(beepUrl())
        beepCache.volume = 0.1
      }
      beepCache.currentTime = 0
      void beepCache.play().catch(() => {})
    }
    catch {
      // Some webviews expose Audio but disable playback or seeking.
    }
  }
  else {
    // eslint-disable-next-line node/prefer-global/process -- avoid a Node import in browsers
    globalThis.process?.stdout?.write('\x07')
  }
}

export default function obnoxiousLog(message: any, ...optionalParams: any[]) {
  // eslint-disable-next-line no-console
  console.log(message, ...optionalParams)
  playBeep()
}
