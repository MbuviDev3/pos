import { NavLink } from "react-router-dom";
import { useState } from "react";

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-gradient-to-r from-blue-600 to-blue-800 text-white shadow-lg">
      <div className="max-w-7xl mx-auto px-4 py-3 flex justify-between items-center">
        <h1 className="text-xl font-bold tracking-wide">POS Demo</h1>

        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-6 text-sm font-medium">
          {["/", "/stock", "/sales", "/expenses", "/debt"].map((path, i) => {
            const names = ["Dashboard", "Stock", "Sales", "Expenses", "Debt"];
            return (
              <NavLink
                key={i}
                to={path}
                className={({ isActive }) =>
                  `hover:text-blue-200 transition duration-300 ${
                    isActive ? "underline underline-offset-4" : ""
                  }`
                }
              >
                {names[i]}
              </NavLink>
            );
          })}
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setOpen(!open)}
        >
          ☰
        </button>
      </div>

      {/* Mobile Dropdown */}
      {open && (
        <div className="md:hidden bg-blue-700 px-4 pb-4 space-y-2">
          <NavLink to="/" className="block">Dashboard</NavLink>
          <NavLink to="/stock" className="block">Stock</NavLink>
          <NavLink to="/sales" className="block">Sales</NavLink>
          <NavLink to="/expenses" className="block">Expenses</NavLink>
          <NavLink to="/debt" className="block">Debt</NavLink>
        </div>
      )}
    </nav>
  );
}