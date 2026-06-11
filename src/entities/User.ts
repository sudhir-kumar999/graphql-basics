import { Column, Entity, JoinColumn, OneToMany, PrimaryGeneratedColumn } from "typeorm";
import { Post } from "./Post";


@Entity("users")
    export class User{
        @PrimaryGeneratedColumn("uuid")
        id!:number

        @Column()
        name!:string

        @Column({unique:true})
        email!:string

        @Column()
        password!:string

        @OneToMany(()=>Post,(posts)=>posts.user)
        posts!:Post[]
    }