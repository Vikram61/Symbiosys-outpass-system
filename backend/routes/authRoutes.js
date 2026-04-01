const express = require('express');
const jwt = require('jsonwebtoken');
const Employee = require('../models/Employee');
const router = express.Router();


router.post('/login',async (req,res)=>{

    try{
        const {empID,password} = req.body;
        const employee =await Employee.findOne({empID}).select('+password');
        
        if(!employee) 
            return res.status(401).json({message:"Invalid Credentials"});

        const isMatch = await employee.comparePassword(password);
        if(!isMatch)
            return res.status(401).json({message:"Invalid Credentials"});
        const token = jwt.sign({
            id:employee._id,
            empID:employee.empID,
            name:employee.name,
            role:employee.role
        },process.env.JWT_SECRET,{expiresIn:"1d"})

        res.json({token,
            employee:{
                id:employee._id,
                empID:employee.empID,
                name:employee.name,
                role:employee.role
            }
        })
    }catch(err){
        console.log(err)
        res.status(500).json({message:"Login failed"});
    
    }
})
module.exports = router;