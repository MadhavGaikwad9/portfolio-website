import React from "react";import 
import { motion } from "framer-motion";
import { useState } from "react";

const Navbar = ({ darkMode, toggleDarkMode }) => {

  const [activeSection, setActiveSection] = useState("home");
  const [isMenuOpen, setIsMenuOpen] = useState(false);


  <div className="bg-red-500 text-white p-10 text-3xl font-bold">
  If this is red, Tailwind is working.
</div>
  const navItems = [
    { name: "Home", link: "#home" },
    { name: "About", link: "#about" },
    { name: "Skills", link: "#skills" },
    { name: "Projects", link: "#projects" },
    { name: "Contact", link: "#contact" },
  ];

  const lightColors = {
    navBg: "bg-gradient-to-r from-orange-200 to-white",
    textPrimary: "text-gray-900",
    textSecondary: "text-gray-800",
    textHover: "text-orange-500",
    textActive: "text-orange-500",
    indicator: "from-orange-500 to-amber-500",
    button: "from-orange-500 to-amber-500",
  };

  const darkColors = {
    navBg: "bg-gradient-to-r from-gray-700 to-black",
    textPrimary: "text-white",
    textSecondary: "text-gray-300",
    textHover: "text-orange-400",
    textActive: "text-orange-400",
    indicator: "from-orange-500 to-amber-500",
    button: "from-orange-500 to-amber-500",
  };

  const colors = darkMode ? darkColors : lightColors;

  const handleNavClick = (itemName) => {
    setActiveSection(itemName.toLowerCase());
    setIsMenuOpen(false);
  };

  return (
    <div className="flex justify-center w-full fixed z-50 mt-4">
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.5 }}
        className={`flex items-center justify-between ${colors.navBg}
        backdrop-blur-lg rounded-2xl px-6 py-3 shadow-lg w-[90%]`}
      >
        
        {/* Logo */}
        <motion.a
          href="/"
          whileHover={{ scale: 1.05 }}
          className="flex items-center space-x-2"
        >
          <span className={`text-xl font-bold ${colors.textPrimary}`}>
            Portfolio<span className="text-orange-500">.</span>
          </span>
        </motion.a>

        {/* Navigation Items */}
        <div className="hidden lg:flex items-center space-x-6">
          {navItems.map((item) => (
            <a
              key={item.name}
              href={item.link}
              onClick={() => handleNavClick(item.name)}
              className="relative"
            >
              <motion.span
                className={`font-medium transition-colors duration-300 ${
                  activeSection === item.name.toLowerCase()
                    ? colors.textActive
                    : `${colors.textSecondary} hover:text-orange-500`
                }`}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
              >
                {item.name}
              </motion.span>

              {activeSection === item.name.toLowerCase() && (
                <motion.div
                  layoutId="navbar-indicator"
                  className={`absolute -bottom-1 left-0
                  right-0 h-0.5 bg-gradient-to-r rounded-full
                  ${colors.indicator}`}
                />
              )}
              
            </a>
          ))}
        </div>

        <div className="flex items-center space-x-2">
          
          {/* Dark Mode Toggle */}
          <motion.button
            whileHover={{ scale: 1.1}}
            whileTap={{ scale: 0.9}}
            onClick={toggleDarkMode}
            className={`p-2 rounded-full ${darkMode
              ? 'bg-gray-700'
              : 'bg-gray-200'
            } transition-colors`}
          >
          </motion.button>

          {/* Button */}
          <motion.a 
            href="#contact"
            whileHover={{ scale:1.05}}
            whileTap={{ scale: 0.95}}
            className={`hidden lg:block px-6 py-2 font-semibold
            rounded-full bg-gradient-to-r ${colors.button}
            text-white shadow-md hover:shadow-lg transition`}
          >
            Hire Me
          </motion.a>
        </div>

        {/* Mobile Menu Button */}
        <div className="flex lg:hidden items-center space-x-4 px-2">
          <motion.button 
            whileTap={{ scale: 0.9}}
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className={`p-2 rounded-lg ${darkMode
              ? 'bg-gray-700'
              : 'bg-gray-200'
            }`}
          >
            {isMenuOpen ? ( 
              <span className={`w-5 h-5 ${darkMode
                ? 'text-white'
                : 'text-gray-700'
              }`}>X</span>
            ) : (
              <span className={`w-5 h-5 ${darkMode
                ? 'text-white'
                : 'text-gray-700'
              }`}>☰</span>
            )}
          </motion.button>
        </div>

      </motion.nav>
    </div>
  );
};

export default Navbar;