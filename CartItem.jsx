import { FcDeleteDatabase } from "react-icons/fc";
import { remove } from "../redux/Slices/CartSlice";
import { useDispatch } from "react-redux";
import toast from "react-hot-toast";


const CartItem = ({item, itemIndex}) => {
  const dispatch = useDispatch();

  const removeFromCart = () => {
    dispatch(remove(item.id));
    toast.success("Item Removed ");

  }


  return (
    <div className="flex items-center p-2 md:p-5 justify-between 
      mt-2 mb-2 md:mx-5">
      <div className="flex md:flex-row p-0 md:p-3 gap-5 items-center">

        <div className="w-[160px]">
          <img className="object-cover " src={item.image}/>
        </div>
        <div className="md:ml-10 self-start space-y-5 w-[100%] md:w-[70%]">
          <h1 className="font-semibold text-slate-700  text-xl">{item.title}</h1>
          <h1 className="text-base text-slate-700 font-medium overflow-y-scroll h-[50px]">{item.description}</h1>
          <div className="flex items-center justify-between">
            <p className="font-bold text-green-600 text-xl">${item.price}</p>

            <div
            className="bg-red-200   rounded-full hover:bg-red-400
              transition-transform duration-300 cursor-pointer w-8 h-8"
            onClick={removeFromCart}>
              <FcDeleteDatabase className="my-2 mx-2"/>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
};

export default CartItem;

