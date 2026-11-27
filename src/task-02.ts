import { input } from "@inquirer/prompts";

export function convertCurrency(idr: number, currency: string) {
  if (currency.toUpperCase() === "USD") {
    return `${idr} IDR → ${(idr / 18500).toFixed(2)} USD`;
  } else {
    return "Mata uang tidak tersedia (baru bisa USD)";
  }
}

const idr = Number(await input({ message: "Nominal Rupiah (IDR):" }));
const currency = await input({ message: "Konversi ke (USD):" });

console.log(convertCurrency(idr, currency));