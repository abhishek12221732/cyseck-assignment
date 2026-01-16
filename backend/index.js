const express = require('express');
const bodyParser = require('body-parser');
const cors = require("cors");

const app = express();
app.use(cors({
  origin: "http://localhost:5173", // frontend URL
}));

app.use(bodyParser.json());

// Assumption: Using in-memory storage 
// Data will be lost if the server restarts
const otpStore = {};   // { phone: { otp, expiresAt } }
const userStore = {};  // { phone: { verified, token } }
const attemptStore = {}; // { phone: { attempts, blockedUntil } }

function generateOtp() {
    return Math.floor(100000 + Math.random() * 900000).toString();
}

app.post("/auth/request-otp", (req, res) => {
    const {phone} = req.body;

    if(!phone) return res.status(400).json({error : "Please enter a phone number."});

    // Check if user is currently in the 10-minute cooldown period
    const attemptMade = attemptStore[phone];
    if(attemptMade && attemptMade.blockedUntil > Date.now()){
        return res.status(403).json({error: "Too many attempts try again later."});
    }

    const otp = generateOtp();
    otpStore[phone] = {
        otp,
        expiresAt : Date.now() + 10*60*1000 // OTP valid for 10 mins
    };

    // Reset attempts if they successfully requested a new OTP
    attemptStore[phone] = {attempts: 0, blockedUntil: 0};
    
    // Mock delivery - check console to see the code
    console.log(`Mock OTP for ${phone}: ${otp}`);
    res.json({message:'OTP sent sucessfully (mock)'});
});

app.post("/auth/verify-otp", (req, res) => {
    const {phone, otp} = req.body;
    if(!phone || !otp) return res.status(400).json({error: "Phone and OTP requried."});

    const attemptMade = attemptStore[phone] || {attempts: 0, blockedUntil: 0};
    
    // Double check: don't let them verify if they are already blocked
    if(attemptMade.blockedUntil>Date.now()) {
        return res.status(403).json({error: "Too many attempts please try again later."});
    }

    const record = otpStore[phone];
    if(!record) return res.status(400).json({error: "OTP not requested"});

    if(record.expiresAt < Date.now()) return res.status(400).json({error: "OTP expired"});

    if(record.otp!=otp){
        attemptMade.attempts += 1;
        
        // 3 strikes rule: block for 10 mins
        if(attemptMade.attempts>=3){
            attemptMade.blockedUntil = Date.now() + 10*60*1000;
            attemptStore[phone] = attemptMade;
            return res.status(403).json({error: "You have failed too many attempts. You are blocked for 10 minutes."});
        }
        attemptStore[phone] = attemptMade;
        return res.status(400).json({error: "Invalid OTP"});
    }

    // Success: clear the attempts and create a session
    attemptStore[phone] = {attempts: 0, blockedUntil: 0};
    
    // Simple string token (mocking a JWT)
    const mocktoken = `mock-token-${phone}`;
    userStore[phone] = {verified: true, token: mocktoken};
    res.json({message: "OTP verified successfully", token: mocktoken});
});

function authMiddleware(req, res, next){
    const token = req.headers.authorization;
    if(!token) return res.status(401).json({error: "No token provided."});

    // Manual lookup since we aren't using a real DB
    const user = Object.values(userStore).find(u => u.token === token);
    if(!user) return res.status(401).json({error: "Invalid token."});

    req.user = user;
    next();
}

app.get("/auth/me", authMiddleware, (req, res) => {
    res.json({user: req.user});
});

const PORT = 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
});