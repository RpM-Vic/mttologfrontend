import { useState, useRef } from "react";
import { Loader } from "../../components/Loader/Loader";

type ApiResponse = {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
  user:{
    name:string;
  }
};

export const Login = () => {
  const initialEmail=localStorage.getItem('initialEmail')||""
  const [message, setMessage] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [email, setEmail] = useState<string>(initialEmail);
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<{email?: string; password?: string}>({});
  const formRef = useRef<HTMLDivElement>(null);

  const handelVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  const validateForm = (): boolean => {
    const newErrors: {email?: string; password?: string} = {};
    let isValid = true;

    if (!email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Please enter a valid email";
      isValid = false;
    }

    if (!password) {
      newErrors.password = "Password is required";
      isValid = false;
    } else if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async () => {
    setMessage("");
    setErrors({});
    localStorage.setItem('initialEmail',email)
    
    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setMessage("Loading...");

    try {
      const url = '/api/login';
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ password, email }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData: ApiResponse = await response.json();
        throw new Error(errorData.message || "Login failed");
      }

      const data: ApiResponse = await response.json();
      
      if (data.ok) {
        console.log(data)
        localStorage.setItem('name', JSON.stringify(data.user.name));
        window.location.href = '/private';
      } else {
        setMessage(data.message || "Login failed");
        if (data.errors) {
          setErrors(data.errors);
        }
      }
    } catch (error) {
      let errorMessage = "The server is busy";
      
      if (error instanceof Error) {
        if (error.name === "AbortError") {
          errorMessage = "Request timed out. Please try again.";
        } else {
          errorMessage = error.message || "An unexpected error occurred";
        }
      }
      
      setMessage(errorMessage);
      console.error("Login Error:", error);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSubmit();
    }
  };

  return (
    <div 
      ref={formRef}
      className="w-full md:w-1/2 bg-gradient-to-br from-blue-600 to-indigo-800 p-8 flex flex-col"
    >
      <h2 className="text-3xl font-bold text-white mb-6">Log in</h2>
      <div className="gap-5">
        <div className="mb-5 text-white">
          <label htmlFor="loginMail">Email</label>
          <input
            type="text"
            placeholder="example@mail.com"
            id="loginMail"
            value={email}
            className={`textField bg-blue-500 placeholder-blue-300 mt-1 block w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
              errors.email ? "border-red-500" : "border-gray-300"
            }`}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>
        
        <div>
          <div className="gap-x-3 flex items-center justify-between">
            <label
              htmlFor="loginPassword"
              className="block text-sm font-medium text-white"
            >
              Password
            </label>
            <button
              type="button"
              className="border text-white rounded-md px-2 hover:bg-gray-700"
              onClick={handelVisibility}
            >
              {isVisible ? 'hide' : 'show'}
            </button>
          </div>
          <input
            type={isVisible ? 'text' : 'password'}
            value={password}
            onKeyDown={handleKeyDown}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="shhhhhh"
            id="loginPassword"
            className={`textField text-white bg-blue-500 placeholder-blue-300 mt-1 block w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
              errors.password ? "border-red-500" : "border-gray-300"
            }`}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">{errors.password}</p>
          )}
        </div>
      </div>

      <div>
        <button
          onClick={handleSubmit}
          type="button"
          disabled={isLoading || !email || !password}
          className="my-6 rounded-md px-4 py-2 bg-gray-700 text-white hover:bg-blue-600 disabled:bg-gray-400 transition-colors focus:ring-offset-2 disabled:opacity-50 w-full"
        >
          {isLoading ? <Loader text="Loading session..." /> : 'Log in'}
        </button>
      </div>

      {message && (
        <p className={`mt-4 text-sm ${
          message.includes("failed") || message === "The server is busy" 
            ? "text-red-500" 
            : "text-blue-500"
        }`}>
          {message}
        </p>
      )}
    </div>
  );
};