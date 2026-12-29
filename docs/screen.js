const video = document.querySelector('video')
const start = document.querySelector('#start')
const scenes = [...document.querySelectorAll('[data-time]')]
const url = new URL(location.href)
const zh = url.searchParams.get('lang') === 'zh'
const language = document.querySelector('#language')
if (zh) {
  document.documentElement.lang = 'zh-Hans'
  document.title = '无尽迷宫 · The Endless Maze'
  for (const item of document.querySelectorAll('[data-zh]')) item.textContent = item.dataset.zh
  language.lang = 'en'
  language.textContent = 'English'
  language.href = '?lang=en'
  document.querySelector('#repo').href += '/blob/main/README.zh-CN.md'
  start.setAttribute('aria-label','播放《无尽迷宫》')
}
function playAt(seconds) {
  start.hidden = true
  video.hidden = false
  if (!video.readyState && seconds > 0) video.src = 'film.mp4#t=' + seconds
  video.currentTime = seconds
  video.play().catch(() => {
    if (video.error) document.querySelector('#fallback').hidden = false
  })
  video.focus({preventScroll:true})
  if (video.getBoundingClientRect().top < 0 || video.getBoundingClientRect().bottom > innerHeight) {
    video.scrollIntoView({block:'center'})
  }
}
let cue = 0
start.onclick = () => playAt(cue)
for (const item of scenes) item.onclick = () => playAt(Number(item.dataset.time))
video.ontimeupdate = () => {
  const current = scenes.findLast(item => video.currentTime >= Number(item.dataset.time) && video.currentTime < Number(item.dataset.end))
  for (const item of scenes) {
    if (current === item) item.setAttribute('aria-current','true')
    else item.removeAttribute('aria-current')
  }
}
video.onended = () => {
  video.hidden = true
  start.hidden = false
  for (const item of scenes) item.removeAttribute('aria-current')
}
const seek = Number(url.searchParams.get('t'))
const selected = scenes.find(item => Number(item.dataset.time) === seek)
if (selected) {
  cue = seek
  const label = document.createElement('span')
  label.textContent = selected.querySelector('time').textContent + '　' + selected.querySelector('span').textContent
  start.querySelector('img').src = selected.querySelector('img').src
  start.classList.add('selected')
  start.setAttribute('aria-label', (zh ? '播放 ' : 'Play ') + label.textContent)
  start.append(label)
  language.href += '&t=' + seek
}
