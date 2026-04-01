const mongoose = require('mongoose');
const dotenv = require('dotenv');

const Employee = require('./models/Employee');

dotenv.config();


const employees = [
  // {
  //   name: "Adina Yashwant Sai",
  //   password: "test123",
  //   designation: "Software Engineer",
  //   role: "employee"
  // },
  // {
  //   name: "Gedela Yerni Venkata Satya Mohan",
  //   password: "test123",
  //   designation:"Developer",
  //   role: "teamLead"
  // },
  {
    name: "Gullipalli Sudarshan Rao",
    password: "test123",
    designation:"Network Engineer",
    role: "teamLead"
  }
  // {
  //   name: "Masana Vikram Vasisht",
  //   password: "test123",
  //   designation:"HR",
  //   role: "hr"
  // }
];

const creatEmployees = async()=>{

    await mongoose.connect(process.env.MONGO_URI);

    for (const emp of employees) {
        await Employee.create(emp);
    }
    console.log("Users created succesfully");
    process.exit();
};

creatEmployees();