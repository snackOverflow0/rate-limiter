import express from "express"
import apiRoutes from "../src/routes/apiRoutes.js"

const app = express()
const PORT = 3000

app.use(express.json())

app.use("/api", apiRoutes)

app.get("/", (req, res) => {
  res.send("Rate Limiter API is running...")
})

app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`)
})