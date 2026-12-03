import express from "express"
import cors from "cors"
import  jwt from  "jsonwebtoken"
import bcrypt from "bcrypt"


const app = express()

app.use(express.json())



app.use(
  cors({
    origin: "http://localhost:5173",
    methods: ["GET","POST","PUT","DELETE"],
    credentials:true
  }),
);

const  secretTokenKey = "mynameisDon" 

const verifyTken= (req,res,next)=>{

try {
        const authheader = req.headers.authorization;
        if (!authheader) {
          return res.status(401).json({
            status: 401,
            success: false,
            message: "Token Required",
          });
        }

const token = authheader.split(" ")[1]

  if (!token) {
    return res.status(401).json({
      success: false,
      message: "Token Required",
    });
  }

        const verifiedToken = jwt.verify(token, secretTokenKey);

  

        req.user = verifiedToken
        next();
} catch (error) {
    return res.status(403).json({
            status: 403,
            success: false,
            message: "invalid token"
    }
)}}

let userData = []

app.post("/signup", async(req,res)=>{
try {
        const {name,email,password} = req.body
const hashPassword = await bcrypt.hash(password,10)
 userData.push({name,email,password:hashPassword})
 console.log(userData);

 res.status(201).json({
    status:201,
    success:true,
    message:"successfully Stored",
    data:userData
 })
 

} catch (error) {
    res.status(500).json({
        status:500,
        success:false,
        message:"internal server error"
   });
    console.log(error.message);
    
}})


app.post("/login",async (req,res)=>{
try {
    console.log("body:", req.body);
    console.log("users:", userData);

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).json
      ({ 
        status:400,
        success: false, 
        message: "Email and password are required" });
    }
  
    const userIsOkay = userData.find(u=>u.email === email);

    if (!userIsOkay) {
    return res.status(401).json({
      status: 401,
      success: false,
      messgae: "does not match email",
    });
    }

   const  validpassword = await bcrypt.compare(password, userIsOkay.password);

    if (!validpassword) {
    return res.status(400).json({
      status: 400,
      success: false,
      message: "Does Not Match",
    });
    }

    const token = jwt.sign({ userEmail: userIsOkay.email }, secretTokenKey);
  return res.status(200).json({
    status: 200,
    success: true,
    message: "succesfully Logged In",
    Jwt_Token: token,
    UserData: userIsOkay,
  });


} catch (error) {
  return res.status(500).json({
    status: 500,
    success: false,
    message: "Internal Server Error",
  });
    console.log(error.message);
    
}
    
})


app.get("/profile",verifyTken ,(req,res)=>{

try {
  const user = userData.find((u) => u.email === req.user.userEmail);

  if (!user) {
    return res.status(404).json({
      status: 404,
      success: false,
      message: "User NOt Found",
    });
  }
  return res.status(200).json({
    status: 200,
    success: true,
    name: user.name,
    email: user.email,
  });
} catch (error) {
  return res.status(500).json({
    status: 500,
    success: false,
    message: "Internal Server Error",
  });
  console.log(error.message);
}


})


app.get("/",(req,res)=>{
res.send("hello World")

})

app.listen(3000 ,()=>{
    console.log("App is running on 3000");
    
})