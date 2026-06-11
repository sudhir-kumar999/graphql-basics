import "reflect-metadata"
import dotenv from "dotenv"
dotenv.config()
import { DataSource } from "typeorm"
import { User } from "../entities/User"
import { Post } from "../entities/Post"
export const AppDataSource=new DataSource({
    type: "postgres",
      url: process.env.DATABASE_URL,
      synchronize: true,
      logging: false,
      entities: [User,Post],
      migrations: [__dirname + "/../migration/*.ts"],
})