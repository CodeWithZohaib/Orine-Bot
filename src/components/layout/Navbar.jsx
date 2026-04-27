import React, { useEffect, useState } from "react";
import GooeyNav from "../reactbits/GooeyNav";
import { useNavigate, useLocation } from "react-router-dom";

const navItems = [
  { label: "Home", href: "/home" },
  { label: "Playground", href: "/playground" },
  { label: "Login", href: "/login" },
  // { label: "Docs", href: "#" },
  // { label: "Login", href: "#" },
];

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const index = navItems.findIndex((item) => location.pathname.startsWith(item.href));
    if (index !== -1) setActiveIndex(index);
  }, [location.pathname]);

  const handleNavClick = (_, item, index) => {
    setActiveIndex(index);
    if (item.href !== "#") {
      navigate(item.href);
    } else {
      alert("Coming soon!");
    }
  };

  return (
    <div className="fixed top-6 left-1/2 -translate-x-1/2 z-50 w-[90vw] max-w-4xl">
      <div className="relative w-full h-[60px] flex items-center justify-center">
        <GooeyNav
          items={navItems}
          activeIndex={activeIndex}
          particleCount={15}
          particleDistances={[90, 10]}
          particleR={100}
          animationTime={600}
          timeVariance={300}
          // colors={[1, 2, 3, 1, 2, 3, 1, 4]}
          onItemClick={handleNavClick}
        />
      </div>
    </div>
  );
};

export default Navbar;
