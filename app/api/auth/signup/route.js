import connectDb from "@/db/connectDb";
import User from "@/models/User";
import { hash } from "argon2";
import { NextResponse } from "next/server";

export async function POST(req) {
  const body = await req.json();
  await connectDb();

  let u = await User.findOne({ email: body.email });

  if (u) {
    return NextResponse.json({ message: "User already exists" }, { status: 409 });
  }

  let hpwd = await hash(body.pwd);

  await User.create({fname: body.fname, lname: body.lname, email: body.email, pwd: hpwd})

  return NextResponse.json({ message: "Registration Successful!!" });
}
