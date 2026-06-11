import { Column, Entity, JoinColumn, ManyToOne, PrimaryGeneratedColumn } from "typeorm";
import { User } from "./User";


@Entity("posts")
export class Post{
    @PrimaryGeneratedColumn("uuid")
    id!:number

    @Column()
    title!:string

    @Column()
    content!:string

    @ManyToOne(()=>User,(user)=>user.posts)
    @JoinColumn({name:"user_id"})
    user!:User
}