import { Outlet, useNavigation } from "react-router";
import { Navbar } from "../components/Navbar";
import { useState } from "react";

export const LayoutPrivate = () => {
  const [isVisible, setIsVisible] = useState<boolean>(false);
  const navigation = useNavigation();

  return (
    <div className="flex">
      {/* Sidebar */}
      <Navbar isVisible={isVisible} setIsVisible={setIsVisible} />

      {/* Main Content */}
      <main
        className={`h-screen overflow-scroll transition-all duration-300 flex-1 ${
          isVisible ? "ml-64" : "ml-0"
        }`}
      >
        {navigation.state === "loading" && (
          <div className="alert alert-info my-5">loading...</div>
        )}
        <Outlet />
      </main>
    </div>
  );
};
