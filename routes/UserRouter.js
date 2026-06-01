const User = require("../models/User");
const Slot = require("../models/Slot");
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const express = require('express');
const Router = express.Router();

// جلب كل المستخدمين
Router.get("/user", async (req, res) => {
    try {
        const allUsers = await User.find();
      
        if (allUsers.length === 0) {
            return res.status(404).send("No users found");
        }
        res.status(200).json(allUsers);
    } catch (error) {
        
        res.status(500).send("Server Error");
    }
});

// إنشاء مستخدم جديد
Router.post('/user/register', async (req, res) => {
    try {
        const { username, email, password } = req.body;

        // 1. تشفير كلمة المرور أولاً (يجب استخدام await)
        const hashedPassword = await bcrypt.hash(password, 10);

        const newUser = new User({
            username,
            email,
            password: hashedPassword // تخزين القيمة المشفرة
        });

        // 2. حفظ المستخدم باستخدام await
        await newUser.save();
        
        res.status(201).send("Successfully created");
    } catch (error) {
        // في حال وجود خطأ (مثل إيميل مكرر)
        console.error(error);
        res.status(400).send("Registration failed: " + error.message);
    }
});
Router.post('/user/register/slot', async (req, res) => {
    try {
        const { num1, num2 } = req.body;

        let newSlot=''
        s=15
        for(i=num1;i<num2;i++){

             newSlot = new Slot({
                name:"xx",
                time:num1
              
            });
            
            await newSlot.save();
            s=s+15
        }


        // 2. حفظ المستخدم باستخدام await
        
        res.status(201).send("Successfully created");
    } catch (error) {
        // في حال وجود خطأ (مثل إيميل مكرر)
        console.error(error);
        res.status(400).send("Registration failed: " + error.message);
    }
});
Router.post("/user/login", async (req, res) => {
    try {
        console.log("Body received:", req.body); 
        const { email, password } = req.body;

        if (!email || !password) {
            return res.status(400).send("Email and password are required");
        }

        const user = await User.findOne({ email: email }).select("+password");
        console.log("User found:", user); // سيطبع إذا وجد المستخدم أم لا

        if (!user) {
            return res.status(400).send("User not found");
        }

        const isPasswordCorrect = bcrypt.compareSync(password, user.password);
        const secret=process.env.PASS
        if (isPasswordCorrect) {
            const token =jwt.sign({
                id:user._id,
                role:user.role
            },secret,{expiresIn:"10d"})
            res.status(200).send(token);
        } else {
            res.status(400).send("Invalid password");
        }
    } catch (error) {
       
        
        res.status(500).json({ message: error.message, stack: error.stack });
    }
});
module.exports = Router;