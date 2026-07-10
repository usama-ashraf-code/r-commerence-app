 import { NavLink } from "react-router"

 export const Header = () => {
   return (
     <>
        <div className="sticky top-0 z-50 flex p-3 justify-between items-center bg-slate-900 shadow-md">
           <div>
              <h2 className="text-white text-2xl font-bold">
                Shop 
                <span className="text-blue-500 p-2 text-2xl">Ease</span>
              </h2>
           </div>
           <div className=" text-white ">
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

             <NavLink to={"/abc"} 
                   className={({ isActive})=>
                    isActive ? "text-blue-500 font-semibold p-3"
                               :"text-white p-3"}>Not Found</NavLink>

             <NavLink to={"/products"} 
                   className={({ isActive})=>
                    isActive ? "text-blue-500 font-semibold p-3"
                               :"text-white p-3"}>Products</NavLink>
           </div> 
        </div>
        </> 
   )
 }
 export default Header
 