import { NextAuthOptions } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import dbConnect from "./db";
import User from "@/model/user.model";
import bcrypt from "bcryptjs";
import Google from "next-auth/providers/google";

const authOptions: NextAuthOptions = {
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: {
          label: "Email",
          type: "text",
          placeholder: "you@company.com",
        },
        password: {
          label: "Password",
          type: "password",
          placeholder: "********",
        },
      },

      authorize: async (credentials) => {
        const email = credentials?.email;
        const password = credentials?.password;
        if (!email || !password) {
          throw new Error("either email or password not found");
        }
        try {
          await dbConnect();

          const user = await User.findOne({ email });
          if (!user) {
            throw new Error("user not found!");
          }

          const isMatch = await bcrypt.compare(password, user.password);
          if (!isMatch) {
            throw new Error("either email or password is incorrect");
          }

          return {
            id: user._id,
            name: user.name,
            email: user.email,
            image: user.image,
          };
        } catch (error) {
          throw new Error("Authentication Error, ERR: " + error);
        }
      },
    }),

    Google({
      clientId: process.env.GOOGLE_CLIENT_ID as string,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET as string,
    }),
  ],

  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google") {
        try {
          await dbConnect();
          const userExists = await User.findOne({ email: user?.email });
          if (!userExists) {
            await User.create({
              name: user?.name,
              email: user?.email,
            });
          }
          user.id = userExists._id as string;

          return true;
        } catch (error) {
          return false;
        }
      }
      return true;
    },

    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
        token.name = user.name;
        token.email = user.email;
        token.image = user.image;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user) {
        session.user.id = token.id as string;
        session.user.name = token.name;
        session.user.email = token.email;
        session.user.image = token.image as string;
      }
      return session;
    },
  },

  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60 * 1000, // 30 days
  },

  pages: {
    signIn: "/login",
    error: "/login",
  },

  secret: process.env.NEXT_AUTH_SECRET,
};

export default authOptions;
