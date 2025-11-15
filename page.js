"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import {
  FaGoogle,
  FaGithub,
  FaEnvelope,
  FaLock,
  FaUser,
  FaSun,
  FaMoon,
} from "react-icons/fa";
import { motion } from "motion/react";
import Swal from "sweetalert2";
import authUser from "../actions/auth/authUser";

const AuthPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const [showPass, setShowPass] = useState(false);
  const [loading, setLoading] = useState(false);
  const [dark, setDark] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const onSubmit = async (data) => {
    try {
      setLoading(true);

      const response = await authUser({
        name: data?.name || "",
        email: data.email,
        password: data.password,
      });

      setLoading(false);

      if (response?.success) {
        Swal.fire({
          title: isRegister ? "Account Created!" : "Login Successful!",
          text: response.message,
          icon: "success",
          timer: 1800,
          showConfirmButton: false,
        });
        reset();
      } else {
        Swal.fire({
          title: "Oops!",
          text: response?.message || "Something went wrong",
          icon: "error",
        });
      }
    } catch (err) {
      setLoading(false);
      Swal.fire("Error", err.message || "Something went wrong", "error");
    }
  };

  // Motion Variant
  const motionVariant = {
    initial: { opacity: 0, x: -15 },
    animate: { opacity: 1, x: 0 },
    transition: { duration: 0.4 },
  };

  return (
    <div className={`${dark ? "dark" : ""}`}>
      <div className="min-h-screen bg-gradient-to-br from-purple-600 via-indigo-600 to-blue-600 dark:from-gray-900 dark:via-gray-800 dark:to-black flex items-center justify-center p-6 relative overflow-hidden">
        {/* FLOATING SHAPES */}
        <motion.div
          animate={{ y: [0, -20, 0], rotate: 360 }}
          transition={{ repeat: Infinity, duration: 12 }}
          className="absolute top-10 left-10 w-24 h-24 bg-white/10 rounded-full blur-2xl"
        />
        <motion.div
          animate={{ y: [0, 20, 0], rotate: -360 }}
          transition={{ repeat: Infinity, duration: 15 }}
          className="absolute bottom-10 right-20 w-32 h-32 bg-white/10 rounded-full blur-3xl"
        />

        {/* THE CARD */}
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 shadow-2xl rounded-3xl grid grid-cols-1 md:grid-cols-2 w-full max-w-5xl overflow-hidden">
          {/* LEFT TOGGLE DARK/LIGHT BUTTON */}
          <button
            className="absolute top-6 right-6 text-white text-xl"
            onClick={() => setDark(!dark)}
          >
            {dark ? <FaSun /> : <FaMoon />}
          </button>

          {/* ================= LEFT SIDE FORM ================= */}
          <div className="p-10 bg-white/20 dark:bg-white/5">
            <motion.div
              key={isRegister ? "register" : "login"}
              {...motionVariant}
            >
              <h2 className="text-4xl font-extrabold mb-6 text-white drop-shadow-md">
                {isRegister ? "Create Account" : "Welcome Back!"}
              </h2>

              <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
                {isRegister && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                  >
                    <label className="label text-white">Full Name</label>
                    <div className="input bg-white/30 text-white input-bordered w-full flex items-center gap-3 backdrop-blur-lg">
                      <FaUser />
                      <input
                        type="text"
                        {...register("name", { required: "Name is required" })}
                        placeholder="John Doe"
                        className="grow placeholder-white/70"
                      />
                    </div>
                  </motion.div>
                )}

                {/* EMAIL */}
                <div>
                  <label className="label text-white">Email</label>
                  <div className="input bg-white/30 text-white input-bordered w-full flex items-center gap-3 backdrop-blur-lg">
                    <FaEnvelope />
                    <input
                      type="email"
                      {...register("email", { required: "Email is required" })}
                      placeholder="email@example.com"
                      className="grow placeholder-white/70"
                    />
                  </div>
                </div>

                {/* PASSWORD */}
                <div>
                  <label className="label text-white">Password</label>
                  <div className="relative input bg-white/30 text-white input-bordered w-full flex items-center gap-3 backdrop-blur-lg">
                    <FaLock />
                    <input
                      type={showPass ? "text" : "password"}
                      {...register("password", {
                        required: "Password required",
                      })}
                      placeholder="•••••••"
                      className="grow placeholder-white/70"
                    />
                    <span
                      className="absolute right-4 cursor-pointer text-white"
                      onClick={() => setShowPass(!showPass)}
                    >
                      {showPass ? "Hide" : "Show"}
                    </span>
                  </div>
                </div>

                {/* LOADING BUTTON */}
                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  disabled={loading}
                  className="btn bg-indigo-600 text-white hover:bg-indigo-700 border-0 w-full shadow-lg"
                >
                  {loading ? (
                    <span className="loading loading-spinner loading-md"></span>
                  ) : isRegister ? (
                    "Create Account"
                  ) : (
                    "Login"
                  )}
                </motion.button>
              </form>

              <p className="mt-4 text-center text-white">
                {isRegister
                  ? "Already have an account?"
                  : "Don’t have an account?"}{" "}
                <button
                  className="underline text-yellow-300"
                  onClick={() => setIsRegister(!isRegister)}
                >
                  {isRegister ? "Login" : "Register"}
                </button>
              </p>
            </motion.div>
          </div>

          {/* ================= RIGHT SIDE OPTIONS ================= */}
          <div className="p-10 bg-white/10 dark:bg-black/20 flex flex-col justify-center gap-4 text-white">
            <h2 className="text-3xl font-bold text-center mb-4">
              Continue With
            </h2>

            <button
              className="btn glass text-white border-white/40 hover:bg-white/30 flex items-center gap-3"
              onClick={() => setIsRegister(true)}
            >
              <FaEnvelope /> Create Account by Email
            </button>

            <button className="btn glass text-white border-white/40 hover:bg-white/30 flex items-center gap-3">
              <FaGoogle /> Login with Google
            </button>

            <button className="btn glass text-white border-white/40 hover:bg-white/30 flex items-center gap-3">
              <FaGithub /> Login with GitHub
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AuthPage;
