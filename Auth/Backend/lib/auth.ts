import { betterAuth } from "better-auth";
import { prisma } from "./prisma";
import { prismaAdapter } from "better-auth/adapters/prisma";

export const auth = betterAuth({
    database: prismaAdapter(prisma, {
        provider: "postgresql",
    }),
    baseURL: "http://localhost:3333",
    trustedOrigins: [
        "http://localhost:5173" // URL exata do seu React/Vite
    ],
    emailAndPassword: { 
        enabled: true,
        requireEmailVerification: false, 
  }
});