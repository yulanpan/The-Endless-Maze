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
// Retain the original scene links shared before the five-act navigation.
const oldScenes = {76:'study', 86:'track', 240:'mirror', 325:'classroom'}
const selected = scenes.find(item => seek >= Number(item.dataset.time) && seek < Number(item.dataset.end))
if (selected) {
  cue = seek
  const label = document.createElement('span')
  const time = [Math.floor(seek / 60), Math.floor(seek % 60)].map(n => String(n).padStart(2,'0')).join(':')
  label.textContent = selected.querySelector('b').textContent + ' · ' + selected.querySelector('span').textContent + '　' + time
  start.querySelector('img').src = oldScenes[seek] ? oldScenes[seek] + '.jpg' : selected.querySelector('img').src
  start.classList.add('selected')
  start.setAttribute('aria-label', (zh ? '播放 ' : 'Play ') + label.textContent)
  start.append(label)
  language.href += '&t=' + seek
}
