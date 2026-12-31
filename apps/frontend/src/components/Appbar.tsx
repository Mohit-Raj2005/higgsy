import {  useNavigate } from "react-router";
import { Button } from "./ui/button";

export function Appbar(){
    const navigate = useNavigate();
    return <div className="bg-black text-white flex justify-between">
                <div className="p-4 text-xl">Higgsfield</div>
            <div className="bg-black-100 flex" >
                <div className="flex item-center p-2">
                    <Button variant={"outline"} onClick={()=>{
                        navigate("/Signup")
                    }}>SignUp</Button>
                </div>
                <div className="flex item-center p-2">
                    <Button variant={"outline"} onClick={()=>{
                        navigate("/Signin")
                    }}>SignIn</Button>
                </div>
            </div>
            </div>
}