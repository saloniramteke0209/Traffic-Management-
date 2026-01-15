import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt'
import { Commuter } from '../model/Commutermodel.js';

const Register = async (req, res) => {
    try {
        const { email, password, phone } = req.body;
        console.log("Received register request:", req.body);

        // Validate input
        if (!email || !password || !phone) {
            return res.status(400).json({ message: "Email, password, and phone are required" });
        }

        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);

        // Check if commuter already exists
        const existingCommuter = await Commuter.findOne({ email });
        if (existingCommuter) {
            return res.status(409).json({ message: "Email already registered" });
        }

        // Create commuter user
        const roleUser = await Commuter.create({
            email,
            phone,
            password: hashedPassword,
            role: 'commuter'
        });

        return res.status(201).json({
            message: "Registration successful",
            user: {
                id: roleUser._id,
                email: roleUser.email,
                role: roleUser.role
            }
        });
    }
    catch (error) {
        console.error("Register error:", error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
}

const Log = async (req, res) => {
    try {
        const { loginIdentifier, password } = req.body;
        console.log("Received login request:", req.body);

        // Validate input
        if (!loginIdentifier || !password) {
            return res.status(400).json({ message: "Email and password are required" });
        }

        // Check user in Commuter model
        const user = await Commuter.findOne({ email: loginIdentifier });
        if (!user) {
            return res.status(401).json({ message: "Invalid email or password" });
        }

        // Verify password
        const passwordMatch = await bcrypt.compare(password, user.password);
        
        if (!passwordMatch) {
            return res.status(401).json({ message: "Invalid credentials" });
        }

        // Update login status
        user.isLoggedIn = true;
        await user.save();

        // Generate JWT token
        const token = jwt.sign(
            {
                userId: user._id,
                email: user.email,
                role: user.role
            },
            process.env.JWT_SECRET,
            { expiresIn: '7d' }
        );

        return res.status(200).json({
            message: "Login successful",
            token,
            user: {
                id: user._id,
                email: user.email,
                role: user.role,
                phone: user.phone || null
            }
        });
    }
    catch (error) {
        console.error("Login error:", error);
        return res.status(500).json({ message: "Server error", error: error.message });
    }
}

const DebugUsers = async (req, res) => {
    try {
        const commuters = await Commuter.find().select('-password');
        return res.status(200).json({ commuters });
    } catch (error) {
        console.error('DebugUsers error:', error);
        return res.status(500).json({ message: 'Server error', error: error.message });
    }
}

export { Log, Register, DebugUsers };