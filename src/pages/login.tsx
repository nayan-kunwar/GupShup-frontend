// Import necessary components and hooks
import { LockClosedIcon } from "@heroicons/react/24/solid";
import { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import { useAuth } from "../context/AuthContext";

// Component for the Login page
const Login = () => {
  const [data, setData] = useState({
    username: "",
    password: "",
  });

  const { login } = useAuth();

  const handleDataChange =
    (name: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setData({
        ...data,
        [name]: e.target.value,
      });
    };

  const handleLogin = async () => await login(data);

  return (
    <div className="flex justify-center items-center h-screen w-screen bg-gradient-to-br from-gray-900 via-gray-800 to-black">
      <div className="w-full max-w-md p-8 rounded-2xl bg-zinc-900 shadow-2xl border border-zinc-700 transition-transform hover:scale-[1.01]">
        <div className="flex flex-col items-center mb-8">
          <div className="flex items-center justify-center w-14 h-14 rounded-full bg-primary/20 mb-4">
            <LockClosedIcon className="h-7 w-7 text-primary" />
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight">
            Welcome Back
          </h1>
          <p className="text-sm text-zinc-400 mt-1">
            Login to continue to GupShup
          </p>
        </div>

        {/* Input fields */}
        <div className="flex flex-col gap-4">
          <Input
            placeholder="Enter your username"
            value={data.username}
            onChange={handleDataChange("username")}
            className="w-full px-5 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-300"
          />
          <Input
            placeholder="Enter your password"
            type="password"
            value={data.password}
            onChange={handleDataChange("password")}
            className="w-full px-5 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-300"
          />
        </div>

        {/* Login button */}
        <Button
          fullWidth
          className="w-full mt-8 px-6 py-3 text-white font-bold rounded-lg"
          disabled={Object.values(data).some((val) => !val)}
          onClick={handleLogin}
        >
          Login
        </Button>

        {/* Divider */}
        <div className="flex items-center gap-4 my-6">
          <span className="h-px w-full bg-zinc-700"></span>
          <span className="text-xs text-zinc-500 uppercase tracking-wider">
            or
          </span>
          <span className="h-px w-full bg-zinc-700"></span>
        </div>

        {/* Register link */}
        <p className="text-center text-sm text-zinc-400">
          Don’t have an account?{" "}
          <a
            className="text-purple-400 hover:text-purple-300 font-medium hover:underline transition duration-300"
            href="/register"
          >
            Register
          </a>
        </p>
      </div>
    </div>
  );
};

export default Login;
