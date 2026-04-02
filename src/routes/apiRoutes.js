import { Router } from "express"

import { rateLimiter } from "../middleware/rateLimiter.js"
import { getLogs, protectedRoute } from "../controllers/logController.js"

const router = Router()

router.get("/protected", rateLimiter, protectedRoute)
router.get("/logs", getLogs)

export default router