import z from "zod"

export const SignupSchema = z.object({
    email:z.email().min(5).max(12),
    username:z.string().min(3).max(8),
    password:z.string().min(3).max(8)
})

