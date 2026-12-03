
import { betterAuth } from "better-auth";
import { prismaAdapter } from "better-auth/adapters/prisma";
import {prisma} from "./prisma"
import {organization} from "better-auth/plugins"
import OrganizationInvitation from "@/emails/OrganizationInvitation";
import {Resend} from "resend"
import {render} from "@react-email/render"
import {sso} from "@better-auth/sso"

const resend = new Resend(process.env.RESEND_API_KEY);

export const auth = betterAuth({
  plugins:[
    organization({
      allowUserToCreateOrganization: true,
      organizationLimit: 1,
      teams: {
        enabled: true
      },

      /** SENDING INVITES FOR JOINING THE ORG */
      async sendInvitationEmail(data) {

        const inviteLink = `${process.env.APP_URL}/accept-invitation/${data.id}`;
        
        const emailHTML = await render(
          OrganizationInvitation({
          name: data.email.split("@")[0],
          inviterName: data.inviter?.user?.name,
          organizationName: data.organization.name,
          role: data.role,
          appName: "d-bug",
          email: data.email,
          inviteUrl: inviteLink,
        })
        )

       const emailResult =  await resend.emails.send({
          from:  "Acme <onboarding@resend.dev>",
          to: data.email,
          subject: `You've been invited to ${data.organization.name}`,
          html: emailHTML

        
      })

      console.log("Result", emailResult)
    }}),

    sso({
      domainVerification: {
        enabled: true
      },
      organizationProvisioning: {
        defaultRole: "member"
      }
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
  socialProviders: {
    github: {
      clientId: process.env.GITHUB_CLIENT_ID as string,
      clientSecret: process.env.GITHUB_CLIENT_SECRET as string
    }
  }

});

