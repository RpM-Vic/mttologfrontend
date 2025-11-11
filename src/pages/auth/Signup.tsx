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

interface IErrors{
  name?: string;
  email?: string; 
  password?: string
  password2?:string
}

export const Signup = () => {
  const [message, setMessage] = useState<string>("");
  const [password, setPassword] = useState<string>("");
  const [password2, setPassword2] = useState<string>("");
  const [email, setEmail] = useState<string>("");
  const [name, setName] = useState<string>("");
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const [isVisible2, setIsVisible2] = useState<boolean>(false);
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [errors, setErrors] = useState<IErrors>({});
  const formRef = useRef<HTMLDivElement>(null);

  const handelVisibility = () => {
    setIsVisible((prev) => !prev);
  };

  const validateForm = (): boolean => {
    const newErrors: {name?: string;email?: string; password?: string, password2?:string,} = {};
    let isValid = true;

    if (!name.trim()) {
      newErrors.name = "Name is required";
      isValid = false;
    }    
    if (!email.trim()) {
      newErrors.email = "Email is required";
      isValid = false;
    } else if (!/^\S+@\S+\.\S+$/.test(email)) {
      newErrors.email = "Please enter a valid email";
      isValid = false;
    }

    if (!password||!password2) {
      newErrors.password = "Password is required";
      isValid = false;
    } 
    if (password.length < 8) {
      newErrors.password = "Password must be at least 8 characters";
      isValid = false;
    }
    if(!/[A-Z]/.test(password)){
      newErrors.password = "Password needs at least one UPPERCASE";
      isValid = false;
    }
    if(!/[a-z]/.test(password)){
      newErrors.password = "Password needs at least one lowercase";
      isValid = false;
    }
    if(!/\d/.test(password)){
      newErrors.password = "Password needs at least one number";
      isValid = false;
    }

    if(password!==password2){
      newErrors.password2 = "The passwords don't match"
      isValid = false;
    }

    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = async () => {
    setMessage("");
    setErrors({});

    if (!validateForm()) {
      return;
    }

    setIsLoading(true);
    setMessage("Loading...");

    try {
      const url = '/api/login/signup';
      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), 15000);

      const response = await fetch(url, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({name, password, email }),
        signal: controller.signal,
      });

      clearTimeout(timeoutId);

      if (!response.ok) {
        const errorData: ApiResponse = await response.json();
        throw new Error(errorData.message || "Login failed");
      }

      const data: ApiResponse = await response.json();
      
      if (data.ok) {
        localStorage.setItem('name', JSON.stringify(data.user.name));
        window.location.href = '/private';
      } else {
        setMessage(data.message || "sign up failed");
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
    <div ref={formRef} className="w-full md:w-1/2 bg-white p-8 flex flex-col">
      <div className="mb-12">
        <h1 className="text-3xl font-bold text-gray-800">Create Account</h1>
        <p className="text-gray-500 mt-2">Join us and start your adventure</p>
      </div>
      <div className="gap-5">
        <div className="mb-5">
          <label htmlFor="loginMail">Email</label>
          <input
            type="text"
            placeholder="example@mail.com"
            id="loginMail"
            value={email}
            className={`textField mt-1 block w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
              errors.email ? 'border-red-500' : 'border-gray-300'
            }`}
            onChange={(e) => setEmail(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          {errors.email && (
            <p className="mt-1 text-sm text-red-500">{errors.email}</p>
          )}
        </div>

        <div className="mb-5">
          <label htmlFor="yourName">Name</label>
          <input
            type="text"
            placeholder="How would you like to be called"
            id="yourName"
            value={name}
            className={`textField mt-1 block w-full px-4 py-2 border rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
              errors.name ? 'border-red-500' : 'border-gray-300'
            }`}
            onChange={(e) => setName(e.target.value)}
            onKeyDown={handleKeyDown}
          />
          {errors.name && (
            <p className="mt-1 text-sm text-red-500">{errors.name}</p>
          )}
        </div>

        {/* password 1 */}
        <div>
          <div className="gap-x-3 flex items-center justify-between">
            <label
              htmlFor="loginPassword"
              className="block text-sm font-medium text-gray-700"
            >
              Password
            </label>
            <button
              type="button"
              className="border rounded-md px-2 hover:bg-gray-700"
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
            className={`textField mt-1 block w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
              errors.password ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.password && (
            <p className="mt-1 text-sm text-red-500">{errors.password}</p>
          )}
        </div>

        {/* password 2 */}
        <div>
          <div className="gap-x-3 flex items-center justify-between">
            <label
              htmlFor="password2"
              className="block text-sm font-medium text-gray-700"
            >
              Confirm password
            </label>
            <button
              type="button"
              className="border rounded-md px-2 hover:bg-gray-700"
              onClick={() => {
                setIsVisible2((prev) => !prev);
              }}
            >
              {isVisible2 ? 'hide' : 'show'}
            </button>
          </div>

          <input
            type={isVisible2 ? 'text' : 'password'}
            value={password2}
            onKeyDown={handleKeyDown}
            onChange={(e) => setPassword2(e.target.value)}
            placeholder="shhhhhh"
            id="password2"
            className={`textField mt-1 block w-full px-4 py-2 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all ${
              errors.password ? 'border-red-500' : 'border-gray-300'
            }`}
          />
          {errors.password2 && (
            <p className="mt-1 text-sm text-red-500">{errors.password2}</p>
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
          {isLoading ? <Loader text="Loading session..." /> : 'Sign up'}
        </button>
      </div>

      {message && (
        <p
          className={`mt-4 text-sm ${
            message.includes('failed') || message === 'The server is busy'
              ? 'text-red-500'
              : 'text-blue-500'
          }`}
        >
          {message}
        </p>
      )}
    </div>
  );
};