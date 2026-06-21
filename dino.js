import {
  incrementCustomProperty,
  setCustomProperty,
  getCustomProperty,
} from "./updateCustomProperty.js"

const dinoElem = document.querySelector("[data-dino]")

const JUMP_SPEED = 0.45
const GRAVITY = 0.0015
const DINO_FRAME_COUNT = 2
const FRAME_TIME = 100

let isJumping
let isDead
let dinoFrame
let currentFrameTime
let yVelocity

export function setupDino() {
  isJumping = false
  isDead = false
  dinoFrame = 0
  currentFrameTime = 0
  yVelocity = 0

  setCustomProperty(dinoElem, "--bottom", 0)

  // Reset sprite every restart
  dinoElem.src = "imgs/dino-run-0.png"

  document.removeEventListener("keydown", onJump)
  document.removeEventListener("touchstart", onJump)

  document.addEventListener("keydown", onJump)
  document.addEventListener("touchstart", onJump)
}

export function updateDino(delta, speedScale) {
  if (isDead) return

  handleRun(delta, speedScale)
  handleJump(delta)
}

export function getDinoRect() {
  return dinoElem.getBoundingClientRect()
}

export function setDinoLose() {
  isDead = true
  dinoElem.src = "imgs/dino-lose.png"
}

function handleRun(delta, speedScale) {
  if (isJumping) {
    dinoElem.src = "imgs/dino-stationary.png"
    return
  }

  if (currentFrameTime >= FRAME_TIME) {
    dinoFrame = (dinoFrame + 1) % DINO_FRAME_COUNT

    dinoElem.src = `imgs/dino-run-${dinoFrame}.png`

    currentFrameTime -= FRAME_TIME
  }

  currentFrameTime += delta * speedScale
}

function handleJump(delta) {
  if (!isJumping) return

  incrementCustomProperty(dinoElem, "--bottom", yVelocity * delta)

  if (getCustomProperty(dinoElem, "--bottom") <= 0) {
    setCustomProperty(dinoElem, "--bottom", 0)
    isJumping = false
  }

  yVelocity -= GRAVITY * delta
}

function onJump(e) {
  if (isDead) return
  if (isJumping) return

  if (e.type === "keydown" && e.code !== "Space") return

  yVelocity = JUMP_SPEED
  isJumping = true
}