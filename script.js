import { updateGround, setupGround } from "./ground.js"
import { updateDino, setupDino, getDinoRect, setDinoLose } from "./dino.js"
import { updateCactus, setupCactus, getCactusRects } from "./cactus.js"

const WORLD_WIDTH = 100
const WORLD_HEIGHT = 30
const SPEED_SCALE_INCREASE = 0.00001

const worldElem = document.querySelector("[data-world]")
const scoreElem = document.querySelector("[data-score]")
const highScoreElem = document.querySelector("[data-high-score]")
const startScreenElem = document.querySelector("[data-start-screen]")

setPixelToWorldScale()
window.addEventListener("resize", setPixelToWorldScale)
document.addEventListener("keydown", handleStart, { once: true })
document.addEventListener("touchstart", handleStart, { once: true })

let lastTime
let speedScale
let score

let highScore = Number(localStorage.getItem("highScore")) || 0

updateHighScoreDisplay()

function update(time) {
  if (lastTime == null) {
    lastTime = time
    window.requestAnimationFrame(update)
    return
  }

  const delta = time - lastTime

  updateGround(delta, speedScale)
  updateDino(delta, speedScale)
  updateCactus(delta, speedScale)
  updateSpeedScale(delta)
  updateScore(delta)

  if (checkLose()) return handleLose()

  lastTime = time
  window.requestAnimationFrame(update)
}

function checkLose() {
  const dinoRect = getDinoRect()

  return getCactusRects().some(rect =>
    isCollision(rect, dinoRect)
  )
}

function isCollision(rect1, rect2) {
  return (
    rect1.left < rect2.right &&
    rect1.top < rect2.bottom &&
    rect1.right > rect2.left &&
    rect1.bottom > rect2.top
  )
}

function updateSpeedScale(delta) {
  speedScale += delta * SPEED_SCALE_INCREASE
}

function updateScore(delta) {
  score += delta * 0.01

  scoreElem.textContent = formatScore(score)

  if (score > highScore) {
    highScore = Math.floor(score)
    localStorage.setItem("highScore", highScore)
    updateHighScoreDisplay()
  }
}

function updateHighScoreDisplay() {
  highScoreElem.textContent = `HI ${formatScore(highScore)}`
}

function formatScore(value) {
  return Math.floor(value)
    .toString()
    .padStart(5, "0")
}

function handleStart() {
  lastTime = null
  speedScale = 1
  score = 0

  scoreElem.textContent = formatScore(0)

  setupGround()
  setupDino()
  setupCactus()

  startScreenElem.classList.add("hide")

  window.requestAnimationFrame(update)
}

function handleLose() {
  setDinoLose()

  if (score > highScore) {
    highScore = Math.floor(score)
    localStorage.setItem("highScore", highScore)
    updateHighScoreDisplay()
  }

  setTimeout(() => {
    document.addEventListener("keydown", handleStart, { once: true })
    document.addEventListener("touchstart", handleStart, { once: true })
    startScreenElem.classList.remove("hide")
  }, 1000)
}

function setPixelToWorldScale() {
  let worldToPixelScale

  if (
    window.innerWidth / window.innerHeight <
    WORLD_WIDTH / WORLD_HEIGHT
  ) {
    worldToPixelScale = window.innerWidth / WORLD_WIDTH
  } else {
    worldToPixelScale = window.innerHeight / WORLD_HEIGHT
  }

  worldElem.style.width = `${WORLD_WIDTH * worldToPixelScale}px`
  worldElem.style.height = `${WORLD_HEIGHT * worldToPixelScale}px`
}