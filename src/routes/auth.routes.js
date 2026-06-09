const express = require('express')

const router = express.Router()

const { registerController, userController, loginController, logoutController } = require("../controller/auth.controller")

router.post('/register', registerController)
router.get('/user', userController)
router.get('/login', loginController)
router.get("/logout", logoutController);

module.exports = router