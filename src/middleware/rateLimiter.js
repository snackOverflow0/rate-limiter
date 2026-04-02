import users from "../models/userStore.js"

const RATE_LIMIT = 5
const TIME_WINDOW = 60 * 1000
const BLOCK_TIME = 2 * 60 * 1000

export function rateLimiter (req, res, next) {
  const ip = req.ip
  const now = Date.now()

  if (!users[ip]) {
    users[ip] = {
      timestamps: [],
      blockedUntil: null
    }
  }

  const user = users[ip]

  // CHECK BLOCK
  if (user.blockedUntil && now < user.blockedUntil){
    const remainingTime = Math.ceil((user.blockedUntil - now) / 1000)

    return res.status(429).json({
      error: "You are temporarily blocked",
      retryAfter: remainingTime
    })
  }

  // Clean old timestamps
  user.timestamps = user.timestamps.filter(
    (time) => now - time < TIME_WINDOW
  )

  // Limit exceeded
  if (user.timestamps.length >= RATE_LIMIT){
    user.blockedUntil = now + BLOCK_TIME

    return res.status(429).json({
      error: "Too many request. Blocked for 2 minutes",
      retryAfter: 20
    })
  }

  user.timestamps.push(now)

  next()
}