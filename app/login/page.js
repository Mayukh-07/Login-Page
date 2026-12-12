"use client";
import { useForm } from "react-hook-form";
import Link from "next/link";
import { signIn } from "next-auth/react";
import { useRouter } from "next/navigation";

const page = () => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    defaultValues: { email: "", pwd: "" },
  });

  const router = useRouter();

  const onSubmit = async (data) => {
    const res = await signIn("credentials", {
      email: data.email,
      pwd: data.pwd,
      redirect: false,
    });

    if (res?.error) {
      alert("Invalid email or password");
      return;
    }
    if (res.ok) reset();

    router.push("/dashboard");
    router.refresh();
  };

  return (
    <>
      <div className="p-9 rounded-md h-[90vh] w-auto mx-auto my-auto flex flex-col items-center">
        <p className="font-bold text-3xl mb-10">Log in to your account</p>
        <form
          onSubmit={handleSubmit(onSubmit)}
          className="flex flex-col justify-center gap-5 w-full"
        >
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
                  ? "rounded-lg border border-red-800 px-3 py-2 w-full"
                  : "rounded-lg border border-black px-3 py-2 w-full"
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
                    /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!#%*?&])[A-Za-z\d@$!#%*?&]+$/,
                  message:
                    "Password must contain uppercase, lowercase, number and special character",
                },
              })}
              className={
                errors.pwd
                  ? "rounded-lg border border-red-800 px-3 py-2 w-full"
                  : "rounded-lg border border-black px-3 py-2 w-full"
              }
            />
          </div>

          <button
            type="submit"
            className="rounded-md border border-blue-700 px-4 py-2.5 text-md font-medium leading-5 text-white bg-blue-700 cursor-pointer focus:outline-none focus:ring-4 focus:ring-blue-300"
          >
            Log in
          </button>
        </form>

        <p className="my-7 text-xl">OR CONTINUE WITH</p>
        <div className="flex flex-col items-center gap-2 p-3">
          <button
            className="flex items-center justify-center border border-gray-300 rounded-lg shadow-md w-xs px-6 py-2 text-sm font-medium text-black cursor-pointer hover:bg-gray-200 hover:text-black focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            onClick={() => {
              signIn("google", { redirectTo: "/dashboard" });
            }}
          >
            <svg
              className="h-6 w-6 mr-2"
              xmlns="http://www.w3.org/2000/svg"
              xmlnsXlink="http://www.w3.org/1999/xlink"
              viewBox="-0.5 0 48 48"
              version="1.1"
            >
              <g
                id="Icons"
                stroke="none"
                strokeWidth="1"
                fill="none"
                fillRule="evenodd"
              >
                <g id="Color-" transform="translate(-401.000000, -860.000000)">
                  <g id="Google" transform="translate(401.000000, 860.000000)">
                    <path
                      d="M9.82727273,24 C9.82727273,22.4757333 10.0804318,21.0144 10.5322727,19.6437333 L2.62345455,13.6042667 C1.08206818,16.7338667 0.213636364,20.2602667 0.213636364,24 C0.213636364,27.7365333 1.081,31.2608 2.62025,34.3882667 L10.5247955,28.3370667 C10.0772273,26.9728 9.82727273,25.5168 9.82727273,24"
                      id="Fill-1"
                      fill="#FBBC05"
                    >
                      {" "}
                    </path>
                    <path
                      d="M23.7136364,10.1333333 C27.025,10.1333333 30.0159091,11.3066667 32.3659091,13.2266667 L39.2022727,6.4 C35.0363636,2.77333333 29.6954545,0.533333333 23.7136364,0.533333333 C14.4268636,0.533333333 6.44540909,5.84426667 2.62345455,13.6042667 L10.5322727,19.6437333 C12.3545909,14.112 17.5491591,10.1333333 23.7136364,10.1333333"
                      id="Fill-2"
                      fill="#EB4335"
                    >
                      {" "}
                    </path>
                    <path
                      d="M23.7136364,37.8666667 C17.5491591,37.8666667 12.3545909,33.888 10.5322727,28.3562667 L2.62345455,34.3946667 C6.44540909,42.1557333 14.4268636,47.4666667 23.7136364,47.4666667 C29.4455,47.4666667 34.9177955,45.4314667 39.0249545,41.6181333 L31.5177727,35.8144 C29.3995682,37.1488 26.7323182,37.8666667 23.7136364,37.8666667"
                      id="Fill-3"
                      fill="#34A853"
                    >
                      {" "}
                    </path>
                    <path
                      d="M46.1454545,24 C46.1454545,22.6133333 45.9318182,21.12 45.6113636,19.7333333 L23.7136364,19.7333333 L23.7136364,28.8 L36.3181818,28.8 C35.6879545,31.8912 33.9724545,34.2677333 31.5177727,35.8144 L39.0249545,41.6181333 C43.3393409,37.6138667 46.1454545,31.6490667 46.1454545,24"
                      id="Fill-4"
                      fill="#4285F4"
                    >
                      {" "}
                    </path>
                  </g>
                </g>
              </g>
            </svg>
            <span>Continue with Google</span>
          </button>
        </div>
        <p>
          Don't have an account?{" "}
          <Link href="/">
            <span className="text-blue-800 hover:text-blue-600 hover:underline cursor-pointer">
              Create one
            </span>
          </Link>
        </p>
      </div>
    </>
  );
};

export default page;
