import { Link } from "react-router-dom";
import logo from "../assets/images/logo2.png";
import { FaSearch, FaShoppingBag, FaBars } from "react-icons/fa";

const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-[#6A4630] bg-[#4A2F1E]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6">
        {/* Logo */}
        <Link to="/" className="flex items-center">
          <img
            src={logo}
            alt="MACBAG Logo"
            className="h-16 w-auto object-contain"
          />
        </Link>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-10 md:flex">
          <Link
            to="/"
            className="text-sm font-medium text-white transition duration-300 hover:text-[#C57A34]"
          >
            Ana Səhifə
          </Link>

          <Link
            to="/collection"
            className="text-sm font-medium text-white transition duration-300 hover:text-[#C57A34]"
          >
            Kolleksiya
          </Link>

          <Link
            to="/about"
            className="text-sm font-medium text-white transition duration-300 hover:text-[#C57A34]"
          >
            Haqqımızda
          </Link>

          <Link
            to="/contact"
            className="text-sm font-medium text-white transition duration-300 hover:text-[#C57A34]"
          >
            Əlaqə
          </Link>
        </nav>

        {/* Right Side */}
        <div className="flex items-center gap-5">
          {/* <button className="text-white transition duration-300 hover:text-[#C57A34]">
            <FaSearch size={18} />
          </button>

          <button className="relative text-white transition duration-300 hover:text-[#C57A34]">
            <FaShoppingBag size={18} />

            <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-[#C57A34] text-[10px] font-semibold text-white">
              2
            </span>
          </button> */}

          {/* Mobile Menu */}
          <button className="text-white transition duration-300 hover:text-[#C57A34] md:hidden">
            <FaBars size={22} />
          </button>
        </div>
      </div>
    </header>
  );
};

export default Header;