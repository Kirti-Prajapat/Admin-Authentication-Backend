const bcrypt = require("bcrypt");
const jwt = require("jsonwebtoken");
const Admin = require("../Model/adminModel");

const adminLogin = async (req, res) => {
    const { email, password } = req.body;

    try {
        //  admin exist or not 
        const admin = await Admin.findOne({ email });
        if (!admin) {
            return res.status(401).json({ message: "Admin not found" })
        }
        //  compare password
        const isMatch = await bcrypt.compare(password, admin.password);
        if (!isMatch) {
            return res.status(400).json({ message: "Wrong Password" });
        }

        //  Generate jwt token 
        const token = jwt.sign({ id: admin._id }, "our secret key", { expiresIn: "30d" })

        console.log("TOKEN GENERATED:", token);

        res.json({
            message: "Login Success",
            user: { role: "admin", email: admin.email },
            token
        });

    } catch (err) {
        console.error("Login error:", err);
        res.status(500).json({ message: "Internal Error" });
    }
}

module.exports = adminLogin;