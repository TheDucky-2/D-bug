
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import {prisma} from "./prisma"
import {organization} from "better-auth/plugins"
import { sendOrganizationInvitation } from "./email";

export const auth = betterAuth({
  plugins:[
    organization({
      allowUserToCreateOrganization: true,
      organizationLimit: 1,
      teams: {
        enabled: true
      },
       async sendInvitationEmail(data) {
        const inviteLink = `https://example.com/accept-invitation/${data.id}`;
        sendOrganizationInvitation({
          email: data.email,
          invitedByUsername: data.inviter.user.name,
          invitedByEmail: data.inviter.user.email,
          teamName: data.organization.name,
          inviteLink,
        });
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
