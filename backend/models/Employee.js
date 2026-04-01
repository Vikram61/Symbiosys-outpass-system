const mongoose = require('mongoose');
const Counter = require('./Counter');
const bcrypt = require('bcryptjs');

const employeeSchema = new mongoose.Schema({
    empID : {
        type:String,
        unique:true,
        immutable:true
    },
    name:{
        type:String,
        required:true,
        trim:true
    },
    password: {
        type:String,
        required:true,
        minLength:6,
        select: false
    },
    designation:{
        type:String,
        required:true
    },
    role:{
        type:String,
        enum: ["employee","teamLead","hr"],
        required:true
    }

},{timestamps:true});

employeeSchema.pre("save", async function (){
    if(this.empID) return;

    const counter = await Counter.findOneAndUpdate(
        {name:"empID"},
        {$inc:{value:1}},
        {new:true, upsert:true}
    );
    let prefix = "EM";
    if (this.role === "teamLead") prefix = "TL";
    if (this.role === "hr") prefix = "HR";

    this.empID = `${prefix}${String(counter.value).padStart(4,"0")}`;
    
})

employeeSchema.pre("save", async function (){
    if(!this.isModified("password")) return;

    this.password = await bcrypt.hash(this.password, 10);

})
//Passwords comparing
employeeSchema.methods.comparePassword = async function(enteredPassword){
     return await bcrypt.compare(enteredPassword,this.password);
}

const Employee = mongoose.model("Employee",employeeSchema);
module.exports = Employee;