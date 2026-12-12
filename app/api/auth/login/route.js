import connectDb from "@/db/connectDb";
import User from "@/models/User";
import { verify } from "argon2";
import { NextResponse } from "next/server";

export async function POST(req) {
  const body = await req.json();
  await connectDb();

  let u = await User.findOne({ email: body.email });

  if (!u) return NextResponse.json({ message: "User not found" },  { status: 401 });

  if (await verify(u.pwd, body.pwd))
    return NextResponse.json({ message: "Account verified" });
  else return NextResponse.json({ message: "Incorrect password" },  { status: 401 });
}
