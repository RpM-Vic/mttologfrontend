
import { NavLink } from "react-router";

interface NavbarProps {
  isVisible:boolean
  setIsVisible: React.Dispatch<React.SetStateAction<boolean>>
}

export const Navbar:React.FC<NavbarProps>=({isVisible,setIsVisible})=> {


  const links = [
    { to: "/private/daily-tracking", label: "Daily Tracking" },
    { to: "/private/generate-orders", label: "Generate Orders" },
    { to: "/private/view-orders", label: "View Orders" },
    { to: "/private/my-orders", label: "My Orders" },
    { to: "/private/preventives", label: "Preventives" },
  ];

  return (
    <>
      {/* Mobile Toggle Button */}
      <button
        className={`fixed cursor-pointer top-4 left-4 z-50 p-2 rounded-md bg-gray-900 text-white hover:bg-gray-800 transition-all duration-300 ${
          isVisible ? "ml-64" : ""
        }`}
        onClick={() => setIsVisible(!isVisible)}
      >
        <div className="w-6 h-6 flex flex-col justify-center">
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
              isVisible ? "rotate-45 translate-y-0.5" : ""
            }`}
          ></span>
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 my-1.5 ${
              isVisible ? "opacity-0" : "opacity-100"
            }`}
          ></span>
          <span
            className={`block h-0.5 w-6 bg-white transition-all duration-300 ${
              isVisible ? "-rotate-45 -translate-y-0.5" : ""
            }`}
          ></span>
        </div>
      </button>

      {/* Navigation Sidebar */}
      <div
        className={`fixed top-0 left-0 h-screen bg-gradient-to-b from-gray-900 to-gray-800 text-white transition-all duration-300 ease-in-out z-40 ${
          isVisible ? "w-64" : "w-0 -translate-x-full"
        }`}
      >
        <div className={`p-6 ${isVisible ? "block" : "hidden"}`}>
          <h1 className="text-2xl font-bold mb-8 text-white flex items-center">
            <svg
              className="w-6 h-6 mr-3 text-blue-400"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M4 6h16M4 12h16M4 18h16"
              />
            </svg>
            Navigation
          </h1>
          
          <nav className="flex flex-col gap-2">
            {links.map((link) => (
              <NavLink
                key={link.to}
                to={link.to}
                className={({ isActive }) =>
                  `flex items-center px-4 py-3 rounded-lg transition-all duration-200 font-medium ${
                    isActive
                      ? "bg-blue-600 text-white shadow-lg transform scale-105"
                      : "text-gray-300 hover:bg-gray-700 hover:text-white hover:translate-x-1"
                  }`
                }
              >
                <span className="w-2 h-2 bg-blue-400 rounded-full mr-3 opacity-70"></span>
                {link.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </div>


    </>
  );
}