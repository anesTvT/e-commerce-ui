// app/components/TypesItems.tsx  (or pages/components - place where you like)
"use client";

import React, { useState } from "react";
import { showToaster } from "./Toast";
import Image from "next/image";
import { useCart } from "@/app/Cart/CartContext/CartCont";
import {
  Dialog,
  DialogTrigger,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from "@/components/ui/dialog";

type Product = {
  name: string;
  key: string;
  type: string;
  image: string;
};

type Props = {
  selectedCategory: string;
};

const products: Product[] = [
  { name: "T-shirt", key: "1", type: "T-shirt", image: "/products/1g.png" },
  { name: "T-shirt", key: "2", type: "T-shirt", image: "/products/1gr.png" },
  { name: "T-shirt", key: "3", type: "T-shirt", image: "/products/2g.png" },
  { name: "T-shirt", key: "4", type: "T-shirt", image: "/products/1gr.png" },
  { name: "T-shirt", key: "5", type: "T-shirt", image: "/products/3b.png" },
  { name: "T-shirt", key: "6", type: "T-shirt", image: "/products/3bl.png" },
  { name: "T-shirt", key: "7", type: "T-shirt", image: "/products/4p.png" },
  { name: "T-shirt", key: "8", type: "T-shirt", image: "/products/4w.png" },
  { name: "T-shirt", key: "9", type: "T-shirt", image: "/products/5bl.png" },
  { name: "T-shirt", key: "10", type: "T-shirt", image: "/products/5o.png" },
  { name: "T-shirt", key: "11", type: "T-shirt", image: "/products/5r.png" },
  { name: "Shoes", key: "12", type: "Shoes", image: "/products/6g.png" },
  { name: "Shoes", key: "13", type: "Shoes", image: "/products/6w.png" },
  { name: "Shoes", key: "14", type: "Shoes", image: "/products/7g.png" },
  { name: "Shoes", key: "15", type: "Shoes", image: "/products/7p.png" },
  { name: "T-shirt", key: "16", type: "T-shirt", image: "/products/8b.png" },
  { name: "bag", key: "88", type: "Bags", image: "/products/bag1.png" },
  { name: "bag", key: "99", type: "Bags", image: "/products/bag1.png" },
  { name: "bag", key: "006", type: "Bags", image: "/products/bag1.png" },
  { name: "costume", key: "343", type: "Dresses", image: "/products/costume.png" },
  { name: "costume", key: "656", type: "Dresses", image: "/products/costume.png" },
  { name: "costume", key: "4545", type: "Dresses", image: "/products/costume.png" },
  { name: "Jacket", key: "53445", type: "Jackets", image: "/products/Jacket.png" },
  { name: "Jacket", key: "545498005", type: "Jackets", image: "/products/Jacket.png" },
  { name: "Jacket", key: "56578", type: "Jackets", image: "/products/Jacket.png" },
];

export default function TypesItems({ selectedCategory }: Props) {

  const { addToCart } = useCart();

    const handleAddClick = (product: Product) => {
      // no validation, just add with whatever is currently selected

      addToCart({
        key: product.key,
        name: product.name,
        image: product.image,
        quantity: quantity || 1,      // if somehow 0/undefined, fallback to 1
        size: selectedSize ?? null,   // can be null
        color: selectedColor ?? null, // can be null
      });

      showToaster(`${product.name} added to cart`);
    };



  const filterProducts =
    selectedCategory === "All"
      ? products
      : products.filter((product) => product.type === selectedCategory);

  const [selectedSize, setSelectedSize] = useState<string | null>(null);
  const [quantity, setQuantity] = useState<number>(1);
  const [selectedColor, setSelectedColor] = useState<string | null>(null);

  const handleQuantityIncrease = () => {
    if (quantity >= 10) return;
    setQuantity((q) => q + 1);
  };

  const handleQuantityDecrease = () => {
    if (quantity <= 1) return;
    setQuantity((q) => q - 1);
  };

  return (
    <div className="mx-6">
      <div className="p-2 mx-10 md:mx-13 lg:mx-26 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-4">
        {filterProducts.map((product) => (
          <div
            key={product.key}
            className="p-4 text-center hover:shadow-lg transition-shadow"
          >
            <Image
              src={product.image}
              alt={product.name}
              width={300}
              height={300}
              className="mx-auto mb-2"
            />
            <p>{product.name}</p>

            <Dialog>
              {/* Use asChild so the button is the trigger element */}
              <DialogTrigger asChild>
                <button className="mt-2 px-4 py-2 bg-yellow-500 text-white rounded hover:bg-yellow-600">
                  Add to Cart
                </button>
              </DialogTrigger>

              {/* Responsive dialog: full width on xs, capped width on sm+, limited height and scrollable */}
              <DialogContent
                className="
                  w-full
                  sm:max-w-[700px]
                  max-h-[85vh]
                  rounded-lg
                  p-4
                  overflow-y-auto
                "
              >
                <DialogHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <DialogTitle>Cart</DialogTitle>
                      <DialogDescription>
                        Review your selection and adjust quantity / size / color.
                      </DialogDescription>
                    </div>

                    {/* Close button provided by shadcn */}
                    <DialogClose asChild>
                      <button
                        aria-label="Close"
                        className="ml-2 rounded-md px-2 py-1 hover:bg-gray-100"
                      >
                        ✕
                      </button>
                    </DialogClose>
                  </div>
                </DialogHeader>

                {/* Dialog body */}
                <div className="flex flex-col sm:flex-row gap-4 mt-4">
                  <div className="flex-shrink-0">
                    <Image
                      src={product.image}
                      alt={product.name}
                      width={280}
                      height={280}
                      className="mx-auto mb-2 max-w-[180px] sm:max-w-[280px] object-contain"
                    />
                  </div>

                  <div className="flex-1">
                    <p className="text-xl font-bold">Product: {product.name}</p>
                    <p className="text-lg font-semibold">Price: $29.99</p>

                    <div className="m-2">
                      <p className="m-2 font-medium">Select Quantity:</p>
                      <div className="flex items-center">
                        <button
                          className="mx-1 px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
                          onClick={handleQuantityDecrease}
                        >
                          -
                        </button>
                        <div className="mx-2 px-3 py-1 border rounded">Qty: {quantity}</div>
                        <button
                          className="mx-1 px-3 py-1 bg-gray-500 text-white rounded hover:bg-gray-600"
                          onClick={handleQuantityIncrease}
                        >
                          +
                        </button>
                      </div>
                    </div>

                    <div className="m-2">
                      <p className="m-2 font-medium">Select Size:</p>
                      <div className="flex flex-wrap">
                        {["S", "M", "L", "XL"].map((size) => {
                          const isSelected = selectedSize === size;
                          return (
                            <button
                              key={size}
                              onClick={() => setSelectedSize(size)}
                              className={
                                (isSelected
                                  ? "bg-black text-white"
                                  : "bg-gray-500 text-white hover:bg-gray-600") +
                                " mx-1 mt-2 px-4 py-2 rounded transition"
                              }
                            >
                              {size}
                            </button>
                          );
                        })}
                      </div>
                    </div>

                    <div className="mt-4">
                      <p className="mb-2 font-medium">Select Color:</p>
                      <div className="flex items-center">
                        {[
                          { name: "Black", code: "bg-black" },
                          { name: "White", code: "bg-white border" },
                          { name: "Red", code: "bg-red-500" },
                          { name: "Blue", code: "bg-blue-500" },
                        ].map((color) => {
                          const isSelected = selectedColor === color.name;
                          return (
                            <button
                              key={color.name}
                              onClick={() => setSelectedColor(color.name)}
                              title={color.name}
                              className={
                                "w-10 h-10 rounded-full mx-1 border-2 transition " +
                                (isSelected ? "border-yellow-500 scale-110" : "border-gray-400") +
                                " " +
                                color.code
                              }
                            />
                          );
                        })}
                      </div>
                    </div>


                  </div>
                </div>

                <DialogFooter className="mt-4 flex justify-end">
                  {/* Extra close (fallback) */}
                  <DialogClose asChild>
                      <div className=" flex gap-2">
                      <button className="px-4 py-2 bg-green-500 text-white rounded hover:bg-green-600" onClick={() => handleAddClick(product)}>
                        Add
                      </button>
                    <button className="px-4 py-2 bg-gray-200 rounded hover:bg-gray-300">
                      Close
                    </button>
                    </div>
                  </DialogClose>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          </div>
        ))}
      </div>
    </div>
  );
}
