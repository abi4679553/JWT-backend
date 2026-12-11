const crypto = require("crypto");

const generateRefreshToken = () => {

    const refreshToken = crypto.randomBytes(32).toString("hex");

    return refreshToken;
};

const hashToken = (token) =>{
    const tokenHash = crypto.createHash("sha256").update(token).digest("hex");
    
    return tokenHash;
}

const getRefreshTokenExpiry = () => {

    const days = Number( process.env.REFRESH_TOKEN_EXPIRY_DAYS);

    if (!Number.isInteger(days) || days <= 0) {
        throw new Error("Invalid refresh token expiry");
    }

    return new Date( Date.now() + days * 24 * 60 * 60 * 1000);

};


module.exports = { generateRefreshToken  ,hashToken, getRefreshTokenExpiry};