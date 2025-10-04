const express= require('express');
const router=express.Router();
const jwt= require('jsonwebtoken');
const User=require('../models/User');


router.post('/register',async(req,res)=>{
    const {name,email,password}=req.body;
    const hashedPassword=await bcrypt.hash(password,10);
    const user=new User({name,email,password:hashedPassword});
    const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:'1d'});
    res.json({token,user:{id:user._id,name:user.name,email:user.email,role:user.role}});
});


router.post('/login',async(req,res)=>{
    const {email,password}=req.body;
    const user=await  User.findOne({email});
    if(!user) return res.status(400).json({msg:'Invalid credentials'});
    const ok=await bcrypt.compare(password,user.password);
    if(!ok) return res.status(400).json({msg:'Invalid credentials'});
    const token=jwt.sign({id:user._id,role:user.role},process.env.JWT_SECRET,{expiresIn:'1d'});
    res.json({token,user:{id:user._id,name:user.name,email:user.email,role:user.role}});
});