import users from "../models/userStore.js"

export function getLogs (req, res){
  res.json(users)
}

export function protectedRoute (req, res){
  res.json({
    message: "You accessed a protected route!"
  })
}