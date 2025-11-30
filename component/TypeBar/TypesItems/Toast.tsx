"use client";

import { Toaster, toast } from "sonner";

export function Toast() {
  return <Toaster richColors position="top-center" />;
}

export function showToaster(productName: string) {
  toast.success(`${productName} added to cart!`);
}

export function DeleteToaster(productName: string) {
  toast.warning(`${productName} item deleted from your cart!`);
}
