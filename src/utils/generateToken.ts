import jwt from 'jsonwebtoken';

interface payload{
    id:number
    email:string
    name:string
}
export const generateAccessToken=(payload:payload)=>{
    const SECRET_KEY:string=process.env.SECRET_KEY!
    return jwt.sign(payload,SECRET_KEY,{
        expiresIn:"10m"
    })
}