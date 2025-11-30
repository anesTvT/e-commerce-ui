// app/cart/page.tsx
"use client";

import Image from "next/image";
import { useCart } from "./CartContext/CartCont";
import { DeleteToaster } from "../../../component/TypeBar/TypesItems/Toast";
import Confirmation from "./CartContext/Confirm/page";
import Link from "next/link";


export default function Cart() {
  const { items, removeFromCart } = useCart();
  const  handleConfirmClick = () => {
    console.log("Order Confirmed");
  }

  const handleAddClick = (items: { name: string }) => {

    DeleteToaster(`${items.name} `);
    
  }

  

  return (
    <div className="p-4 max-w-3xl mx-auto">
      <h1 className="text-2xl font-bold mb-4">Your Cart</h1>

      {items.length === 0 && <p className="text-gray-500">No items in cart.</p>}

      <div className="space-y-4">
        {items.map((item) => (
          <div
            key={item.key + (item.size || "") + (item.color || "")}
            className="flex items-center gap-4 border p-3 rounded-lg"
          >
            <Image
              src={item.image}
              alt={item.name}
              width={64}
              height={64}
              className="object-contain"
            />

            <div className="flex-1">
              <p className="font-semibold">{item.name}</p>
              <p className="text-sm text-gray-600">
                Qty: {item.quantity}
                {item.size && <> | Size: {item.size}</>}
                {item.color && <> | Color: {item.color}</>}
              </p>
            </div>

            <button
              className="px-3 py-1 bg-red-500 text-white rounded hover:bg-red-600 text-sm"
              onClick={() => removeFromCart(item.key)}
              onClickCapture={() => handleAddClick(item)}
            >
              Remove
            </button>
          </div>
        ))}
      </div>
      <div>

        {items.length != 0 && 
        <Link href="/Cart/CartContext/Confirm">
        <button className="mt-6 w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700"onClick={handleConfirmClick} >
          Confirm
        </button>

        </Link>
        }
        
      </div>
    </div>
  );
}
