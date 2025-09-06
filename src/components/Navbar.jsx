import React from "react";
import { Link, useLocation } from "react-router-dom";

function Navbar() {
  const { pathname } = useLocation();

  // Show Home in nav when on /contact, otherwise show Contact in its place
  const items = React.useMemo(() => {
    if (pathname === "/contact") {
      return [
        { label: "Home", to: "/" },
        { label: "Privacy", to: "/privacy" },
        { label: "Terms", to: "/terms" },
      ];
    }
    return [
      { label: "Privacy", to: "/privacy" },
      { label: "Terms", to: "/terms" },
      { label: "Contact", to: "/contact" },
    ];
  }, [pathname]);

  return (
    <header className="fixed top-0 left-0 w-full bg-white border-b border-gray-200 z-50 ">
      <div className="max-w-[1200px] mx-auto px-5 py-5 h-16 flex justify-between items-center">
        <Link to="/" className="text-[24px] font-bold text-[#1e3a8a]">
          cura8.live
        </Link>
        <nav className="hidden md:flex space-x-8 text-brand-textmedium font-medium">
          {items.map((item) => (
            <Link key={item.label} to={item.to} className="hover:text-brand-blue text-base text-gray-500">
              {item.label}
            </Link>
          ))}
        </nav>
      </div>
    </header>
  );
}

export default Navbar;
