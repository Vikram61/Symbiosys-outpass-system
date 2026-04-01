
const express = require('express');
const cors = require('cors');
const app = express();
const dotenv = require('dotenv');
const mongoose = require('mongoose');
const {Server} = require('socket.io');
const http = require('http');

//Routes importing
const authRoutes = require('./routes/authRoutes');
const outpassRoutes = require('./routes/outpassRoutes');

dotenv.config();
const server = http.createServer(app);

//Socket.IO setup
const io = new Server(server,{
   cors:{
      origin:"*",
      methods:["GET","POST","PUT"]
   }
});
app.set("io",io);

//middleware
app.use(cors());
app.use(express.json());


//Routes
app.use('/api/auth',authRoutes);
app.use('/api/outpass',outpassRoutes);


const PORT = process.env.PORT || 5000;

//MONGODB connection

mongoose.connect(process.env.MONGO_URI)
 .then(()=>{
    console.log("Mongo DB connected successfully");
 })
 .catch((err)=>{
    console.log("Connection failed "+err);
 })

//Socket Connection

io.on("connection", socket=>{
   console.log("Socket connected",socket.id);

   socket.on("join",employeeId=>{
      socket.join(employeeId);
   });

   socket.on("disconnect",()=>{
      console.log("Socket disconnected",socket.id);
   })
})


//Server starting

server.listen(PORT,()=>{
    console.log(`Server listening to port ${PORT}`)
})