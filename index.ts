import { createServer } from "node:http";
import { createYoga } from "graphql-yoga";
import { createSchema } from 'graphql-yoga';
import { PrismaClient } from "@prisma/client";
import {
  DateResolver,
  JSONResolver,
  JSONObjectResolver,
} from "graphql-scalars";

import { JSON } from "graphql-scalars/typings/mocks";
import { JSONObject } from "graphql-scalars/typings/typeDefs";
export const prisma = new PrismaClient();
//export const builder = new SchemaBuilder({});

export interface Context {
  prisma: PrismaClient
}

export const context: Context = {
  prisma: prisma,
}


const typeDefs = `

scalar DateTime
scalar JSON
scalar JSONObject


type superstore {
  id: ID!
  Category: String!
  City: String!
  Country:       String!
  Customer_ID:   String!  
  Customer_Name: String!   
  Discount:      Float!
  Order_Date:    DateTime! 
  Order_ID:      String!   
  Postal_Code:   Int!      
  Product_ID:    String!  
  Product_Name:  String!  
  Profit:        Float!
  Quantity:      Int!
  Region:        String!
  Row_ID:        Int!     
  Sales:         Float!
  Segment:       String!
  Ship_Date:     DateTime! 
  Ship_Mode:     String!   
  State:         String!
  Sub_Category:  String!  
  
}
type Query {
  aggregate(action: JSONObject): JSONObject!
  filter(where: JSONObject, orderBy: JSONObject): [superstore!]
}
`;
const resolvers = {
JSONObject: JSONObjectResolver,
JSON: JSONResolver,
DateTime: DateResolver,
Query: {
  aggregate: async (_: any, args: any) => {
    return prisma.superstore.aggregate( args.action );
  },
  filter: async (_: any, args: any) => { return prisma.superstore.findMany({ where: args.where, orderBy: args.orderBy } )

  }
}
};

export const schema = createSchema({
  resolvers,
  typeDefs,
  
});


const yoga = createYoga({ schema });

// Pass it into a server to hook into request handlers.
const server = createServer(yoga);

// Start the server and you're done!
server.listen(4000, () => {
  console.info("Server is running on http://localhost:4000/graphql");
});
