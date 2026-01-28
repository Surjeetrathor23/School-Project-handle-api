const User = require('../Models/User');
const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");

class AuthController {

    static register = async (req, res) => {
        try {
            //  res.send(req.body)
            const { name, email, password, role } = req.body;
            const hashed = await bcrypt.hash(password, 10);
            const admin = await User.create({
                name,
                email,
                password: hashed,
                role: "admin"
            });
            res.status(201).json({ message: "Admin registered", adminId: admin._id });

        } catch (error) {
            console.log(error)
        }

    };

    // LOgin (admin  + student)
    static login = async (req, res) => {
        try {
            const { email, password } = req.body;

            const user = await User.findOne({ email });

            if (!user) {
                return res.status(400).json({ message: "User not found" });
            }

            const isMatch = await bcrypt.compare(req.body.password, user.password);

            if (!isMatch) {
                return res.status(401).json({ message: "Invalid Credentials" });
            }
            // token
            const token = jwt.sign(
                { id: user._id, email: user.email },
                process.env.JWT_SECRET,
                { expiresIn: "1d" }
            );
            // console.log(token)

            // cookie
            res.cookie("token", token, {
                httpOnly: true,
                secure: process.env.NODE_ENV === "production", // production me true
                sameSite: "strict",
                maxAge: 24 * 60 * 60 * 1000 // 1 day
            });

            res.status(200).json({
                message: "Login Successful",
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "server error" });
        }
    };

    // Logout
    static logout = async (req, res) => {
        try {
            res.clearCookie("token");
            res.status(200).json({ message: "Logout successful" })
        } catch (error) {
            res.status(500).json({ message: "server error" });
        }
    };

    static changepassword = async (req, res) => {
        try {
            const { oldPassword, newPassword } = req.body;

            const userId = req.user.id;   // ✅ correct

            const user = await User.findById(userId);
            if (!user) {
                return res.status(400).json({ message: "User not found" });
            }

            const ismatch = await bcrypt.compare(oldPassword, user.password);
            if (!ismatch) {   // ✅ correct
                return res.status(400).json({ message: "old password incorrect" });
            }

            const hashed = await bcrypt.hash(newPassword, 10);

            user.password = hashed;
            await user.save();

            res.status(200).json({
                message: "password changed successfully"
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "server error" });
        }
    };

    // ✅ PROFILE API (AUTO LOGIN)
    static profile = async (req, res) => {
        try {
            // authMiddleware se user aa raha hai
            const userId = req.user.id;

            const user = await User.findById(userId).select("-password");

            if (!user) {
                return res.status(404).json({ message: "User not found" });
            }

            res.status(200).json({
                user: {
                    id: user._id,
                    name: user.name,
                    email: user.email,
                    role: user.role
                }
            });

        } catch (error) {
            console.log(error);
            res.status(500).json({ message: "Server error" });
        }
    };



}
module.exports = AuthController;