import express from "express"
import employeeAuth from "../auth/employeeAuth.js"
import employeeLogin from "../service/employee.login.js"
import employeeSignup from "../service/employee.signup.js"
import employeeSignMidd from "../middleware/signupMiddleware.js"
import employeeLoginMidd from "../middleware/loginMiddleware.js"
let router = express.Router()

router.post("/signup",employeeSignMidd,employeeSignup)
router.post("/login",employeeLoginMidd,employeeAuth,employeeLogin)

export default router