// import { GraphQLError } from "graphql/error";
import { AppDataSource } from "../config/datasource";
import { Post } from "../entities/Post";
import { User } from "../entities/User";
import bcrypt from 'bcrypt';
import { generateAccessToken } from "../utils/generateToken";
const userRepo = AppDataSource.getRepository(User);
const postRepo = AppDataSource.getRepository(Post)
import { Response } from "express";
interface contextTpe{
  res:Response
}
interface Users {
  name: string;
  id: number;
  email: string;
  password: string;
  message: String;
}
interface argsInput {
  id: number;
  input: Users;
}
interface postData{
    title:string
    content:string
    slug:string
    user_id:number
}
interface argsPostInput {
  id: number;
  input: postData;
}

interface inputLogin{
    email:string
    password:string
}
interface logArgs{
  input:inputLogin
}

export const userResolver = {
  Query: {
    hello: () => {
      return "hello world";
    },
    world: () => {
      return "test second query";
    },
    getUser: async () => {
      const users = await userRepo.find();
      return {
        message: "user fetched",
        success: true,
        user: users,
      };
    },

    getUserById: async (_: any, args: argsInput) => {
      const idUser = await userRepo.findOne({
        where: {
          id: args.id,
        },
        relations:{
            posts:true
        }
      });
      return {
        message: "ok",
        success: true,
        user: idUser,
        posts:idUser?.posts
      };
    },
  },

  Mutation: {
    createUser: async (_: any, args: argsInput) => {
      const { email, password, name } = args.input;
      console.log(name, email, password);
      if (!email || !password || !name) {
        throw new Error("every field is required");
      }
      let checkUser=await userRepo.findOne({
        where:{
          email:args.input.email
        }
      })
      if(checkUser){
        throw new Error("User already exist")
      }
      let hashPassword=await bcrypt.hash(args.input.password,10)
      args.input.password=hashPassword
      let result = await userRepo.save(args.input);
      console.log(result)
      return {
        success: true,
        message: "ok",
        user: result,
      };
    },


    loginUser:async(_:any,args:logArgs,{res}:contextTpe)=>{
      console.log(args.input)
      const {email,password}=args.input
      const users=await userRepo.findOne({
        where:{
          email:email
        }
      })
      if(!users){
        throw new Error("No user found signup first")
      }
      const verify=await bcrypt.compare(password,users?.password)
      console.log(verify)
      if(!verify){
        throw new Error("password is wrong")
      }
      const payload={
        id:users.id,
        email:users.email,
        name:users.name
      }
      const token=await generateAccessToken(payload)
      
      res.cookie("accessToken",token,{
        httpOnly:true,
        sameSite:"lax"
      })
      return {
        success:true,
        message:"ok",
        userDetails:{
          id:users.id,
          email:users.email
        }
      }
    },

    updateUser: async (_: any, args: argsInput) => {
      console.log(args.input.name);
      const { email, name } = args.input;
      const user = await userRepo.findOne({
        where: {
          id: args.id,
        },
      });
      if (!user) {
        throw new Error("no user found");
      }
      if (name) {
        user.name = name;
      }
      if (email) {
        user.email = email;
      }
      const save = await userRepo.save(user);

      return {
        success: true,
        message: "data update",
        user: save,
      };
    },


    createPost:async(_:any,args:argsPostInput)=>{
        const user=await userRepo.findOne({
            where:{
                id:args.id!
            },

        })
        if (!user) {
        throw new Error("no user found");
      }
    //   args.input.user_id=user.id
        const saveData= await postRepo.save({...args.input,user:user})
        console.log(saveData)
        return {
            success:true,
            message:"ok",
            posts:[saveData]
        }
    }
  },
};
