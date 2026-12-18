import log from 'obnoxious-log'

const button = document.querySelector('button')!
let count = 0
button.addEventListener('click', () => {
  count++
  log('Test beep', count)
  button.textContent = `Log and beep again (${count})`
})
