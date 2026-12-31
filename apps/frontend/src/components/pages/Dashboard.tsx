import { Input } from "../ui/input"
import { Button } from "../ui/button"
import axios from "axios"
import { BACKEND_URL } from "@/config"
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query"
import { useEffect, useState } from "react"
import { data } from "react-router"

async function createAvatar({url, name} : {name : string, url : string}){
   const response = await axios.post(`${BACKEND_URL}/api/v1/avatar`,{
        name,images: url
    })
    return response.data;
}

async function getAvatar() {
    const response = await axios.get(`${BACKEND_URL}/api/v1/avatars`);
    return response.data.avatars;
}
export function Dashboard(){
    const [avatarUrl, setAvatarUrl] = useState("");
    const [name, setName] = useState("");
    const [avatar, setAvatar] = useState([]);
    const queryClient = useQueryClient();
    const mutation = useMutation({
        mutationFn:createAvatar,
        onSuccess:(data)=>{
            queryClient.invalidateQueries({queryKey:['avatars']});
        }
    })
    const query = useQuery({
        queryFn: getAvatar,
        queryKey:['avatars']
    })
    return <div>
        DashBoard  page
        <div className="border w-md p-4">
            <Input placeholder="name" onChange={(e)=>{
                setName(e.target.value)
            }}></Input>
            <Input placeholder="url" onChange={(e) => {
                setAvatarUrl(e.target.value)
            }}></Input>
            <Button variant={"outline"} onClick={async() =>{
               await mutation.mutate({
                    name,url:avatarUrl
                })
            }}> Create Avatar</Button>
        </div>
        <div>
          {/* {JSON.stringify(query.data)} */}
            {query.data?.map(avatars => <div>
                {avatars.name}
            </div>)}
        </div>
        
    </div>
}