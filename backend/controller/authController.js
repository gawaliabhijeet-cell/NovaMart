const User = require('../model/User')
const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const sendEmail = require('../utils/sendEmail')


const generateToken = (id) => {
    return jwt.sign({ id }, process.env.JWT_SECRET, {
        expiresIn: '30d',
    })
}

// register user
const registerUser = async (req, res) => {
    const { name, email, password } = req.body;
    try{
        const existingUser = await User.findOne({ email });
        if(existingUser){
            return res.status(400).json({ message: "User already exists" });
        }
        // Todo: Hash the password before saving (you can use bcrypt or any other hashing library)
    // Todo: Implement jwt token generation for user authentication after registration
    // Todo: OTP sending and verification for email confirmation (you can use nodemailer or any other email service)
    // Todo: welcome email

    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

        const Newuser =  User.create({ name, email, password: hashedPassword });
           if(Newuser){
            const otp = Math.floor(100000 + Math.random() * 900000); // Generate a 6-digit OTP
            const message = `
            welcome to NovaMart ${name}! Your account has been successfully created.
            Thank you for registering with us. We are excited to have you on board.
            Your OTP for email verification is: ${otp}`;
            
            await sendEmail(email, "Welcome to NovaMart - Email Verification", message);

            res.status(201).json({ 
                _id: Newuser._id,
                name: Newuser.name,
                email: Newuser.email,
                token: generateToken(Newuser._id),
                message: "User registered successfully. Please check your email for verification."
                 });
           }else{
            res.status(400).json({ message: "Invalid user data" });
           }

    } catch (error) {
        res.status(500).json({ message: "Error registering user", error });
    }
}

module.exports = { registerUser }