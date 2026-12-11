const User = require("../models/User");
const bcrypt = require("bcryptjs");
const jwt = require("jsonwebtoken");
const RefreshToken = require("../models/RefreshToken");

const { generateRefreshToken, hashToken, getRefreshTokenExpiry} = require("../utils/TokenUtils");

const Register = async (req, res) => {
    try {
        const { name, email, password } = req.body || {};

        if (!name || !email || !password) {
            return res.json({ message: "All fields are required" });
        }

        const existingUser = await User.findOne({ email });

        if (existingUser) {
            return res.json({ message: "Email already exists" });
        }

        const hashedPassword = await bcrypt.hash(password, 10);

        await User.create({
            name,
            email,
            password: hashedPassword
        });

        return res.json({ success: true, message: "Register Successfully" });

    } catch (error) {
        console.error(error.message);

        return res.json({ success: false, message: "Registration failed" });
    }
};

const Login = async (req, res) => {
    try {

        console.log("Login function called");
        console.log("Received fields:", Object.keys(req.body || {}));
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

        const accessToken = jwt.sign(
            {
                id: user._id,
                type: "access"
            },
            process.env.ACCESS_TOKEN_SECRET,
            {
                expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
                algorithm: "HS256"
            }
        );

         // 5. Refresh Token Generation
        const refreshToken = generateRefreshToken();

        // 6. Refresh Token Hashing
        const tokenHash = hashToken(refreshToken);

        // 7. Expiry Date
        const expiresAt = getRefreshTokenExpiry();

        // 8. MongoDB Storage
        await RefreshToken.create({
            userId: user._id,
            tokenHash: tokenHash,
            expiresAt: expiresAt
        });

        // 9. Response
        return res.status(200).json({
            success: true,
            message: "Login Successfully",
            accessToken: accessToken,
            refreshToken: refreshToken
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
const Refresh = async (req, res) => {
    try {

        const { refreshToken } = req.body || {};

        if (!refreshToken || typeof refreshToken !== "string") {
            return res.status(400).json({
                success: false,
                message: "Refresh Token is required"
            });
        }

       
        const tokenHash = hashToken(refreshToken);

        // 4. Find Token in MongoDB
        const storedToken = await RefreshToken.findOne({
            tokenHash: tokenHash
        });

        // 5. Verify Token Exists
        if (!storedToken) {
            return res.status(401).json({
                success: false,
                message: "Invalid Refresh Token"
            });
        }

        // 6. Check Token Expiry
        if (storedToken.expiresAt <= new Date()) {
            return res.status(401).json({
                success: false,
                message: "Refresh Token Expired"
            });
        }

        // 7. Check Revoked Token
        if (storedToken.revokedAt) {
            return res.status(401).json({
                success: false,
                message: "Refresh Token Revoked"
            });
        }

        // 8. Verify User
        const user = await User.findById(storedToken.userId);

        if (!user) {
            return res.status(401).json({
                success: false,
                message: "User not found"
            });
        }

        // 9. Generate New Access Token
        const accessToken = jwt.sign(
            {
                id: user._id,
                type: "access"
            },
            process.env.ACCESS_TOKEN_SECRET,
            {
                expiresIn: process.env.ACCESS_TOKEN_EXPIRY,
                algorithm: "HS256"
            }
        );

        // 10. Response
        return res.status(200).json({
            success: true,
            message: "Access Token Refreshed Successfully",
            accessToken: accessToken
        });

    } catch (error) {

        console.log(error.message);

        return res.status(500).json({
            success: false,
            message: "Token Refresh Failed"
        });
    }
};

module.exports = { Register, Login, Dashboard,Refresh };