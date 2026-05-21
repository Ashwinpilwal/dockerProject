const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')
const userModel = require("../models/user");
const { route } = require('../Router/authRouter');

const signup = async (req, res) => {
    try{
        
        const {name, email, password} = req.body;
        const user = await userModel.findOne({email}); // return true(if email found) / false(if email not found)
        if(user){
            return res.status(409)
                .json({message: "User already exists, you can login", success: false})
        }

        const userData = new userModel({name, email, password});
        userData.password = await bcrypt.hash(password, 10)

        await userData.save();
        res.status(201)
            .json({message: "SignUp successfully", success: true})
        
    } catch(err){
        res.status(500)
            .json({
                mesaage: "Internal error",
                success: true
            })
    }
}
const login = async (req, res) => {
    try{
        const {name, email, password} = req.body;
        const user = await userModel.findOne({email}); // return true(if email found) / false(if email not found)
        if(!user){
            return res.status(409)
            .json({message: "User doesn't exists, you can signin", success: false})
        }
        
        const isPassEqual = await bcrypt.compare(password, user.password);
        if(!isPassEqual){
            return res.status(403)
            .json({message:"Password wrong ha Ch*tiya", success: false})
        }
        console.log(user.name, "succesfully loggedIn!!✅")
        
        const jwtToken = jwt.sign(
            {email: user.email, _id: user._id}, 
            process.env.JWT_SECRET,
            {expiresIn: '1h'}
        )
        
        res.status(200)
            .json({
                message: "Login successfully",
                success: true,
                jwtToken,
                email: user.email,
                name: user.name
            })
        
    } catch(err){
        res.status(500)
            .json({
                mesaage: "Internal error",
                success: false
            })
    }

}

module.exports = {
    signup,
    login
}