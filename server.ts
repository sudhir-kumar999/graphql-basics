import express from "express";
import { AppDataSource } from "./src/config/datasource";
const app = express();
import { ApolloServer } from "@apollo/server";
import { startStandaloneServer } from "@apollo/server/standalone";
import { userTypeDefs } from './src/schema/schema';
import { userResolver } from './src/resolver/resolver';
import { expressMiddleware } from "@as-integrations/express5";
import cookieParser from 'cookie-parser';


async function dbCall() {
  await AppDataSource.initialize();

  const server = new ApolloServer({
    typeDefs:userTypeDefs,
    resolvers:userResolver,
    csrfPrevention: false
  });
  // const { url } = await startStandaloneServer(server, {
  //   listen: {
  //     port: 4000,
  //   },
  // });
  // console.log(`server is running at ${url}`);
await server.start()
app.use(cookieParser())
app.use(express.json())
app.use(
  '/graphql',
  // cors({
  //   origin: 'http://localhost:3000', // Specify your frontend domain
  //   credentials: true,               // Required to allow cookie passing
  // }),
  expressMiddleware(server, {
    context: async ({ req, res }) => ({ req, res }),
  })
);
app.listen(4000,()=>{
  console.log("server is running on port 4000")
})
}
dbCall();
