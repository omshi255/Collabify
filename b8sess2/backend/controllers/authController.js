const User = require('../models/User')
const generateToken = require('../utils/generateToken')

exports.register = async(req,res)=>{
    const{name, email, password, role} = req.body;
    try {
        const exists = await User.findOne({email});
        if(exists) return res.status(400).json({message: "Email already existing"})

        const user = await User.create({name, email, password, role})
        const token = generateToken(user)
        res.status(201).json({
            user: {id: user._id, name: user.name, email: user.email, role: user.role },
            token
        });
    } catch (error) {
        res.status(500).json({message: 'Server error: ', error: error.message})
    }
}

exports.login = async(req,res)=>{
    const{email, password} = req.body;
    try {
        const user = await User.findOne({email});
        if(!user) return res.status(401).json({message: 'Invalid credentials'})
        
        const isMatch = await user.matchPassword(password);
        if(!isMatch) return res.status(401).json({message: 'Invalid credentials'})

        const token = generateToken(user);

        res.json({
            user:  {id: user._id, name: user.name, email: user.email,password:user.password, role: user.role },
            token 
        })
        

    } catch (error) {
        res.status(500).json({message: 'Server error: ', error: error.message})
    }
}


exports.logout = async (req, res) => {
    try {
        // Client should delete the token from localStorage/cookies
        res.status(200).json({ message: "Logout successful, please remove token on client side" });
    } catch (error) {
        res.status(500).json({ message: 'Server error: ', error: error.message });
    }
};