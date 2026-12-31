import { z } from "zod";
export const CreateUserSchema = z.object({
    username: z.string,
    password: z.string
})

export const CreateAvatarSchema = z.object({
    name: z.string,               // name of the avatar
    images: z.array(z.string())  // give an array of image urls of the avatar user wants to create
})