import express from "express";
const app = express();

// Auth
app.post("/api/v1/signup", (req,res)=>{

})

app.post("/api/v1/signinp", (req,res)=>{

})

// Avatars
app.post("/api/v1/avatar", (req,res)=>{

})
app.get("/api/v1/avatar/:avatarId", (req,res)=>{

})
app.get("/api/v1/avatars", (req,res)=>{

})

// Videos
app.post("/api/v1/video", (req,res)=>{

})
app.get("/api/v1/video/:videoId", (req,res)=>{

})
app.get("/api/v1/videos", (req,res)=>{

})

//Models
app.get("/api/v1/models", (req,res)=>{

})

//User
app.get("/api/v1/me", (req,res)=>{

})




app.listen(3000, ()=>{console.log("server running on port 3000")});