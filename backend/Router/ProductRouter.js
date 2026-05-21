const ensureAuthenticated = require('../middlewares/auth');

const router = require('express').Router();

router.get("/", ensureAuthenticated, (req, res)=>{
    console.log("----Logged in user Details-----", req.user)
        res.status(200).json([
        {
            name: "mobile",
            price: 10000
        },{
            name: "tv",
            price: 386655
        }
    ])
    
})

module.exports = router; 