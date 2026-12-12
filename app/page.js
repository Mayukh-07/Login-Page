"use client";
import Link from "next/link";
import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function Home() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { fname: "", lname: "", email: "", pwd: "", cnfpwd: "" },
  });

  const router = useRouter();

  const onSubmit = async (data) => {
    const { cnfpwd, ...signupdata } = data;
    const response = await fetch("/api/auth/signup", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(signupdata),
    });
    

    const result = await response.json();
    if (!response.ok) {
      alert(result.message || "Signup failed");
      return;
    }

    const res = await signIn("credentials", {
      email: data.email,
      pwd: data.pwd,
      redirect: false,
    });

    if (res?.error) {
      alert(result.message);
      return;
    }
    reset();
    router.push("/dashboard");
    router.refresh();
  };

  return (
    <>
      <div className="p-9 rounded-md h-[90vh] w-auto mx-auto my-auto flex flex-col items-center">
        <p className="font-bold text-3xl mb-10">Create Account</p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col justify-center gap-5"
        >
          <div className="flex justify-around gap-3">
            <div className="flex flex-col">
              <label htmlFor="fname">First Name</label>
              <input
                id="fname"
                type="text"
                {...register("fname", {
                  required: "Required field",
                  minLength: 3,
                  maxLength: 20,
                })}
                className={
                  errors.fname
                    ? "rounded-lg border border-red-800 px-3 py-2"
                    : "rounded-lg border border-black px-3 py-2"
                }
              />
            </div>
            <div className="flex flex-col">
              <label htmlFor="lname">Last Name</label>
              <input
                id="lname"
                type="text"
                {...register("lname", {
                  required: "Required field",
                  minLength: 2,
                  maxLength: 20,
                })}
                className={
                  errors.lname
                    ? "rounded-lg border border-red-800 px-3 py-2"
                    : "rounded-lg border border-black px-3 py-2"
                }
              />
            </div>
          </div>
          <div className="flex flex-col">
            <label htmlFor="email">Email</label>
            <input
              id="email"
              type="text"
              {...register("email", {
                required: "Required field",
                pattern: {
                  value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                  message: "Enter a valid email",
                },
              })}
              className={
                errors.email
                  ? "rounded-lg border border-red-800 px-3 py-2"
                  : "rounded-lg border border-black px-3 py-2"
              }
            />
          </div>
          <div className="flex flex-col">
            <label htmlFor="pwd">Password</label>
            <input
              id="pwd"
              type="text"
              {...register("pwd", {
                required: "Required field",
                minLength: 6,
                maxLength: 20,
                pattern: {
                  value:
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$#!%*?&])[A-Za-z\d@$#!%*?&]+$/,
                  message:
                    "Password must contain uppercase, lowercase, number and special character",
                },
              })}
              className={
                errors.pwd
                  ? "rounded-lg border border-red-800 px-3 py-2"
                  : "rounded-lg border border-black px-3 py-2"
              }
            />
          </div>
          {errors.pwd && <p>{errors.pwd.message}</p>}
          <div className="flex flex-col">
            <label htmlFor="cnfpwd">Confirm Password</label>
            <input
              id="cnfpwd"
              type="password"
              {...register("cnfpwd", {
                required: "Required field",
                validate: (value, formVal) =>
                  value === formVal.pwd || "Passwords should be same",
              })}
              className={
                errors.cnfpwd
                  ? "rounded-lg border border-red-800 px-3 py-2"
                  : "rounded-lg border border-black px-3 py-2"
              }
            />
          </div>

          <button
            type="submit"
            className="rounded-md border border-blue-700 px-4 py-2.5 text-md font-medium leading-5 text-white bg-blue-700 cursor-pointer focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            Create Account
          </button>
        </form>
        <p>
          Already have an account?{" "}
          <Link href="/login">
            <span className="text-blue-800 hover:text-blue-600 hover:underline cursor-pointer">
              Sign in
            </span>
          </Link>
        </p>
      </div>
    </>
  );
}
