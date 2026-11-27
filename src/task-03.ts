import { input } from "@inquirer/prompts";

export function calculateDiscount(price: number) {
  if (price >= 100000) {
    const total = price - price * 0.1;
    return `Diskon 10% → Total bayar: Rp ${total}`;
  } else {
    return `Tanpa diskon → Total bayar: Rp ${price}`;
  }
}

const price = Number(await input({ message: "Harga barang (Rp):" }));

console.log(calculateDiscount(price));