import { Login } from "./Login";
import { Signup } from "./Signup";

export const Auth = () => {

  return (
    <div className="bg-gray-100 min-h-screen flex items-center justify-center p-4">
      <div className="w-full max-w-6xl mx-auto bg-white rounded-xl shadow-2xl overflow-hidden flex flex-col md:flex-row">
        <Login/>
        <Signup/>
      </div>

    </div>
  );
};

