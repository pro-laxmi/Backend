import { prisma } from "../config/db.js";
import bcrypt from "bcryptjs";
import { generateToken } from "../utils/generateToken.js";

const register = async (req, res) => {
    const { name, email, password } = req.body;

    // Check if the user is already exist
    const userExist = await prisma.user.findUnique({
        where: { email: email },
    })

    if (userExist) {
        return res
            .status(400)
            .json({
                error: "User Already exists with this email..."
            })
    }

    // Hash Password
    const salt = await bcrypt.genSalt(10);
    const hashedPassword = await bcrypt.hash(password, salt);

    // Create user
    const user = await prisma.user.create({
        data: {
            name,
            email,
            password: hashedPassword
        }
    })

    // Generate JWT token
    const token = generateToken(user.id, res);

    res.status(201).json({
        status: "Successfully Registered.",
        data: {
            user: {
                id: user.id,
                name: name,
                email: email
            },
            token,
        },
    });
};

// Login functionality with JWT
const login = async (req, res) => {
    const { email, password } = req.body;

    // check if user email exists
    const userEmailExist = await prisma.user.findUnique({
        where: { email: email }
    })

    if (!userEmailExist) {
        return res
            .status(401)
            .json({
                error: "Invalid email or Password"
            })
    }

    const user = userEmailExist

    // Verify the Password
    const isPasswordValid = await bcrypt.compare(password, user.password);
    if (!isPasswordValid) {
        return res
            .status(401)
            .json({
                error: "Invalid email or Password"
            })
    }

    // Generate JWT token
    const token = generateToken(user.id, res);

    res.status(200).json({
        status: "Successfully Logged in.",
        data: {
            user: {
                id: user.id,
                email: user.email
            },
            token,
        },
    });
};

const logout = async (req, res) => {
    res.cookie('jwt', '', {
        httpOnly: true,
        expires: new Date(0),
    });
    res.status(200).json({
        status: "Success.",
        message: "Successfully logged Out"
    });
};

export { register, login, logout }