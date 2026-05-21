const {signup} = require('../controllers/authController')
const {signupValidation} = require('../middlewares/authValidation')
const {login} = require('../controllers/authController')
const {loginValidation} = require('../middlewares/authValidation')


const router = require('express').Router();

router.get("/", (req, res)=>{
    res.send("Hello this is the Auth")
})

router.post('/login', loginValidation, login)

router.post('/signup', signupValidation, signup) 


module.exports = router;