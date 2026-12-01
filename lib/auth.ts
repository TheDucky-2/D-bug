
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import {prisma} from "./prisma"
import {organization} from "better-auth/plugins"

export const auth = betterAuth({
  plugins:[
    organization({
      allowUserToCreateOrganization: true,
      organizationLimit: 1,
      teams: {
        enabled: true
      },
    })
  ],
  database: prismaAdapter(
  prisma, 
  { provider: 
    "postgresql"
  }),
  baseURL: "http://localhost:3000/",
  emailAndPassword: { 
    enabled: true
  },

});
