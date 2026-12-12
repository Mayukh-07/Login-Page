import NextAuth from "next-auth";
import Credentials from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import connectDb from "./db/connectDb";
import User from "./models/User";
import { verify } from "argon2";

export const { handlers, signIn, signOut, auth } = NextAuth({
  providers: [
    Credentials({
      credentials: {
        email: {
          label: "Email",
          type: "email",
        },
        pwd: {
          label: "Password",
          type: "password",
        },
      },

      async authorize(credentials, req) {
        const { email, pwd } = credentials ?? {};
        await connectDb();

        let u = await User.findOne({ email: email });

        if (!u) return null;

        if (await verify(u.pwd, pwd))
          return {
            id: u._id.toString(),
            email: u.email,
            name: `${u.fname} ${u.lname}`.trim(),
          };
        else return null;
      },
    }),

    GoogleProvider({
      clientId: process.env.GOOGLE_ID,
      clientSecret: process.env.GOOGLE_SECRET,
    }),
  ],

  session: {
    strategy: "jwt",
    maxAge: 7 * 24 * 60 * 60,
  },

  callbacks: {
    async signIn({ user, account}) {
      if (account.provider === "google") {
        const email = user.email;
        await connectDb();

        let u = await User.findOne({ email: email });
        if (!u) {
          return false;
        }
      }
      return true;
    },
  },
});
