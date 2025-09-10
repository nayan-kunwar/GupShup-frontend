import { LockClosedIcon } from "@heroicons/react/20/solid";
import { useState } from "react";
import Button from "../components/Button";
import Input from "../components/Input";
import { useAuth } from "../context/AuthContext";

const Register = () => {
  const [data, setData] = useState({
    email: "",
    username: "",
    password: "",
  });

  const { register } = useAuth();

  const handleDataChange =
    (name: string) => (e: React.ChangeEvent<HTMLInputElement>) => {
      setData({
        ...data,
        [name]: e.target.value,
      });
    };

  const handleRegister = async () => await register(data);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 to-black flex items-center justify-center p-4">
      <div className="max-w-md w-full bg-gray-800 rounded-xl shadow-2xl p-8 border border-gray-700">
        <div className="flex justify-center mb-6">
          <h1 className="text-4xl font-extrabold text-white">GupShup</h1>
        </div>
        <h2 className="text-3xl font-bold text-center text-white mb-8 flex items-center justify-center">
          <LockClosedIcon className="h-9 w-9 text-purple-400 mr-3" /> Register
        </h2>

        <div className="space-y-5">
          <Input
            placeholder="Enter your email..."
            type="email"
            value={data.email}
            onChange={handleDataChange("email")}
            className="w-full px-5 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-300"
          />
          <Input
            placeholder="Choose a username..."
            value={data.username}
            onChange={handleDataChange("username")}
            className="w-full px-5 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-300"
          />
          <Input
            placeholder="Create a strong password..."
            type="password"
            value={data.password}
            onChange={handleDataChange("password")}
            className="w-full px-5 py-3 rounded-lg bg-gray-700 text-white border border-gray-600 focus:ring-2 focus:ring-purple-500 focus:border-transparent transition duration-300"
          />
        </div>

        <Button
          fullWidth
          disabled={Object.values(data).some((val) => !val)}
          onClick={handleRegister}
          className="w-full mt-8 px-6 py-3 text-white font-bold rounded-lg"
        >
          Register
        </Button>

        <p className="text-center text-gray-400 mt-6 text-base">
          Already have an account?{" "}
          <a
            className="text-purple-400 hover:text-purple-300 font-medium hover:underline transition duration-300"
            href="/login"
          >
            Login here
          </a>
        </p>
      </div>
    </div>
  );
};

export default Register;