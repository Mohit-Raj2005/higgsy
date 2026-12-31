import express from "express";
import { prisma } from "./db";
import { CreateAvatarSchema, CreateUserSchema } from "./types";
import cors from "cors"
const app = express();
app.use(express.json())
app.use(cors());
// Auth
app.post("/api/v1/signup", async(req,res)=>{
    // const {success, data} = CreateUserSchema.safeParse(req.body);
    // if(!success){
    //     res.status(403).json({
    //         message: "Incorrect credentials"
    //     });
    //     return;
    // }
    const user = await prisma.user.create({
        data:{
            username: req.body.username,
            password: req.body.password
        }
    })
    res.json({
        id: user.id
    });
})

app.post("/api/v1/signinp", (req,res)=>{

})

// Avatars
app.post("/api/v1/avatar",async (req,res)=>{
    const {success, data} = CreateAvatarSchema.safeParse(req.body);
    if(!success){
        res.status(403).json({
            message:"wrong input data"
        });
        return
    }

    // putting dummy data in the database for the avatar
    await prisma.avatar.create({
        data:{
            userId:"1",
            name: req.body.name
        }
    })
    res.json();
});

// putting d
app.get("/api/v1/avatar/:avatarId", async (req,res)=>{
    const avatar = await prisma.avatar.findMany({
        where:{
            userId : "1",
        }
    })
    res.json({avatar})
})

app.get("/api/v1/avatars",async (req,res)=>{
    const avatars = await prisma.avatar.findMany({
        where: {
            userId: "1"
        }
    })
    res.json({avatars})
});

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