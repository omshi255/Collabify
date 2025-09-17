const User = require('../models/User');

exports.getProfile = (req, res) => {
    if (!req.user) {
        return res.status(404).json({ message: "User not found" });
    }

    res.json({
        id: req.user._id,
        name: req.user.name,
        email: req.user.email
    });
};

exports.listUsers = async(req,res)=>{
    try {
        const users = await User.find().select('-password');
        res.json(users);
    } catch (error) {
        res.status(500).json({message: 'Server error'})
        
    }
}