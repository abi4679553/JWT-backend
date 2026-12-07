const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");

const Register = async (req, res) => {
    try {
       const { name, email, password } = req.body || {};

        if (!name || !email || !password) {
            return res.json({message: "All fields are required"});
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.json({ message: "Email already exists"});
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword
        });

        return res.json({ success: true,  message: "Register Successfully" });

    } catch (error) {
        console.error(error.message);

        return res.json({ success: false,   message: "Registration failed" });
    }
};

const Login = async (req, res) => {
    try {

        const { email, password } = req.body || {};

        if (!email || !password) {
            return res.status(400).json({
                message: "All fields are required"
            });
        }

        const user = await User.findOne({ email });

        if (!user) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const isMatch = await bcrypt.compare(
            password,
            user.password
        );

        if (!isMatch) {
            return res.status(401).json({
                message: "Invalid email or password"
            });
        }

        const token = jwt.sign(
            { id: user._id },
            process.env.JWT_SECRET,
            { expiresIn: "1h" }
        );

        return res.status(200).json({
            success: true,
            message: "Login Successfully",
            token: token
        });

    } catch (error) {
        console.log(error.message);

        return res.status(500).json({
            success: false,
            message: "Login Failed"
        });
    }
};

const Dashboard = (req, res) => {

    return res.json({
        success: true,
        message: "Welcome to Dashboard",
        userId: req.user.id
    });

};

module.exports = { Register, Login,Dashboard};