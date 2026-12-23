const userModel = require('../models/user.model');
const jsonwebtoken = require('jsonwebtoken');
const bcrypt = require('bcryptjs');

async function register(req, res) {

    const { username, email, password, role="user" } = req.body;

    const  isUserAlreafyExists = await userModel.findOne({ 

        $or: [
            { username: username },
            { email: email }
        ]
    })

        if (isUserAlreafyExists) {
            return res.status(409).json({ message: 'User already exists' });
        }

        const hash = await bcrypt.hash(password, 10);

        const user = await userModel.create({
            username,
            email,
            password : hash,
            role
        })

        const token = jsonwebtoken.sign({
            id: user._id,
            role: user.role
        }, process.env.JWT_SECRET)

        res.cookie('token', token)


        res.status(201).json({
            message: 'User registered successfully',
            user: {
                id: user._id,
                username: user.username,
                email: user.email,
                role: user.role
            }
        })
            

    }



    async function loginUser(req, res) {

        const { username, email, password } = req.body;
    }

    module.exports = { registerUser: register }