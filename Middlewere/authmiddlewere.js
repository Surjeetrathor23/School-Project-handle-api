const jwt = require("jsonwebtoken");

const authmiddlewere = (req, res, next) => {
    try {
        const token = req.cookies.token;
       // console.log(token)
        if (!token) {
            return res.status(401).json({ message: "unauthrized" })
        }
        const decoded = jwt.verify(token, process.env.JWT_SECRET);
        console.log(decoded)
        req.user = decoded;
        next();
    } catch (error) {
        console.log(error);
        res.status(500).json({ message: "server error" });
    }
};

module.exports = authmiddlewere;