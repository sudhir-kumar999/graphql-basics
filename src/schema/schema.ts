export const userTypeDefs = `#graphql

input userInput {
  name: String!
  email: String!
  password:String
}
type User {
  name: String!
  id:ID!
  email: String!
  password:String
}

type UserRes{
    success:Boolean,
    message:String,
    user:User
}


type Query{
    hello:String
    world:String
    getUser:UserRes!
    getUserById(id:ID!):SingleUser
}

input postInput{
    title:String
    content:String
    slug:String
    # user_id:ID
}
type postData{
    # user_id:ID
    id:ID
    title:String
    content:String
    slug:String
}

type postRes{
    success:Boolean
    message:String
    posts:[postData]
}

type SingleUser{
    success:Boolean
    message:String
    user:User
    posts:[postData]
}


input inputLogin{
    email:String!
    password:String!
}

type loginOutput{
    id:ID
    email:String

}
type loginRes{
    success:Boolean
    message:String
    userDetails:loginOutput
}

type Mutation {
  createUser(input:userInput):UserRes!
  loginUser(input:inputLogin):loginRes
  updateUser(id:ID,input:userInput):SingleUser
  createPost(id:ID,input:postInput):postRes
}
`;


