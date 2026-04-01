
const authorize=(...roles)=>{
    return (req,res,next)=>{
        if(!req.employee ||!roles.includes(req.employee.role))
            return res.status(403).json({message:"Forbidden"});
        next();
    }
}
module.exports = {authorize};