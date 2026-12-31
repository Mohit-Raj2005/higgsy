import { Card } from "../ui/card";
import { Input } from "../ui/input";
import { Button } from "../ui/button";
import { useState } from "react";
import axios from "axios";
import { BACKEND_URL } from "@/config"
import { useNavigate } from "react-router";
import { useMutation } from "@tanstack/react-query";


async function signup({username,password}:{username: string, password:string}) {
    const response = await axios.post(`${BACKEND_URL}/api/v1/signup`,{
            username,
            password
        });

        return response.data;
    
}
export function Signup(){
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const navigate = useNavigate();

    const mutation = useMutation({
        mutationFn:signup,
        onSuccess:() => {

        }
    })
   

    return <div className="flex min-h-screen min-w-screen">
       <div className="min-h-screen flex-1 bg-black">

       </div>
       <div className="screen flex-1 ">
        <div className="flex h-full bg-red-200  items-center justify-center">
            <Card className="p-8">
                <Input placeholder="Username" onChange={(e) =>{
                    setUsername(e.target.value)
                }}/>
                <Input placeholder="Password" onChange={(e) =>{
                    setPassword(e.target.value);
                }}/>
                <Button variant={"outline"} onClick={async () =>{
                    try{
                       await mutation.mutate({
                        username, password
                    });
                    navigate("/Signin")
                    }
                    catch(e){
                        alert("Error while signup")
                    }

                }}>SignUp</Button>
            </Card>
        </div>

       </div>
    </div>
}