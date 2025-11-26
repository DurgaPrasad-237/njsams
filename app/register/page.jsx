"use client";


import { useState } from "react";
import registerApartment from "../services/registerapartmentservices"
import { toast } from "sonner";

export default function RegisterPage() {
  const [apartmentname, setapartmentName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role,setRole] = useState("Admin");
  const [name, setName] = useState("");

  const handleRegister = async () => {
    const data = await registerApartment.register(name,apartmentname,email,password,role);
    toast.success(data.message);
  };

  return (
    <div className="flex flex-col items-center justify-center h-screen bg-gray-100">
      <div className="bg-white p-8 rounded-xl shadow-lg w-96">
        <h1 className="text-2xl font-bold mb-6 text-center">Register</h1>

        <input
          type="text"
          placeholder="Full Name"
          className="w-full p-3 border rounded mb-3"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />

        <input
          type="text"
          placeholder="Apartment Name"
          className="w-full p-3 border rounded mb-3"
          value={apartmentname}
          onChange={(e) => setapartmentName(e.target.value)}
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full p-3 border rounded mb-3"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full p-3 border rounded mb-3"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        <input
          type="text"
          className="w-full p-3 border rounded mb-3"
          value="Admin"
          disabled
        />

        <button
          onClick={handleRegister}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded cursor-pointer"
        >
          Register
        </button>
      </div>
    </div>
  );
}
