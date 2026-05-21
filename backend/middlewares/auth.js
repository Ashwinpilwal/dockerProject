const jwt = require('jsonwebtoken')
const ensureAuthenticated = (req, res, next)=>{
    const auth = req.headers['authorization']; //We will give authorization by our own to match to real jwt to verify it. It is the same authozation that we give in postman Authorization section.

    if(!auth){
        return res.status(403)
            .json({message: "Unauthorized, JWT token is required"})
    }
    try{
        const decoded = jwt.verify(auth, process.env.JWT_SECRET)
        req.user = decoded;
        // console.log("Decoded: ",req.user);
        next();
    } catch(err){
        return res.status(403)
            .json({message: "Unauthorized, JWT token wrong or expired"})
    }
}

module.exports = ensureAuthenticated;