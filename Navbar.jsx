 import { PiShoppingCartSimpleFill } from "react-icons/pi";
import { useSelector } from "react-redux";
import { NavLink } from "react-router-dom";


const Navbar = () => {

 const {cart} = useSelector((state) => state);

 return (
  <div className=" w-full  rounded-md ">
    <nav className="flex justify-between items-center h-20 max-w-6xl mx-auto ">

      <NavLink to="/">
      <div className="">
      <img
      className="rounded-3xl h-14 ml-28"
      src="../logo.png"/>
      </div>
      </NavLink>
      
      <div className="flex items-center font-medium
       text-slate-100 mr-28 space-x-6">
      <NavLink to="/">
         <p className="">Home</p>
      </NavLink>

      <NavLink to="/cart">
        <div className="relative ">
         
           <PiShoppingCartSimpleFill className="text-xl"/>
           {
            cart.length > 0 &&
             <span className="absolute -top-1 -right-2 bg-green-600
              text-xs w-4 h-4 flex justify-center items-center animate-bounce 
             rounded-full text-white">{cart.length}</span>
         
           }
          
          
        </div>
      </NavLink>

      </div>
    </nav>

  </div>
 )
};

export default Navbar;

