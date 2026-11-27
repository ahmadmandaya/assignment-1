import { input } from "@inquirer/prompts";

export function checkBMI(Berat: number, Tinggi: number) {
  const bmi = Berat / ((Tinggi / 100) * (Tinggi / 100));

  if (bmi >= 18 && bmi < 25) {
    return `BMI ${bmi.toFixed(1)} → Ideal`;
  } else {
    return `BMI ${bmi.toFixed(1)} → Tidak ideal`;
  }
}

const Berat = Number(await input({ message: "Berat badan (kg):" }));
const Tinggi = Number(await input({ message: "Tinggi badan (cm):" }));

console.log(checkBMI(Berat, Tinggi));