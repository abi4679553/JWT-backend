const jwt = require("jsonwebtoken");

const AuthMiddleware = (req, res, next) => {

    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith("Bearer ")) {
        return res.json({ success:false, message: "Token required"});
    }

    const token = authHeader.split(" ")[1];

    try {

        const decoded = jwt.verify(
            token,
            process.env.JWT_SECRET
        );

        req.user = decoded;

        next();

    } catch (error) {

        return res.json({success:false, message: "Invalid or Expired Token"
        });

    }
};

module.exports = AuthMiddleware;