import { NavLink } from "react-router";

const Footer = () => {
  return (
    <footer className="bg-slate-900 text-white">
      <div className="max-w-8xl mx-auto px-8 py-0">

        <div className="flex justify-between items-center">

          <div>
            <h2 className="text-xl font-bold">ShopEase</h2>
            <p className="text-sm text-gray-400">
              Your Online Shopping Partner
            </p>
          </div>

          <div className="flex gap-8">
            <NavLink to={"/"} 
                   className={({ isActive})=>
                    isActive ? "text-blue-500 font-semibold p-3"
                               :"text-white p-3"}>Home</NavLink>

            <NavLink to={"/about"} 
                   className={({ isActive})=>
                    isActive ? "text-blue-500 font-semibold p-3"
                               :"text-white p-3"}>About</NavLink>
                               
            <NavLink to={"/cart"} 
                   className={({ isActive})=>
                    isActive ? "text-blue-500 font-semibold p-3"
                               :"text-white p-3"}>Cart</NavLink>

            <NavLink to={"/products"} 
                   className={({ isActive})=>
                    isActive ? "text-blue-500 font-semibold p-3"
                               :"text-white p-3"}>Products</NavLink>
          </div>

        </div>

        <hr className="my-2 border-gray-700" />

        <p className="text-center text-gray-400 text-sm">
          © 2026 ShopEase. All Rights Reserved.
        </p>

      </div>
    </footer>
  );
};

export default Footer;