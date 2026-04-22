function calculateBMI() {
  const weight = Number(document.getElementById("weight").value);
  const heightCm = Number(document.getElementById("height").value);

  if (!weight || !heightCm) return;

  const heightM = heightCm / 100;
  const bmi = weight / (heightM * heightM);

  let category = "";

  if (bmi < 18.5) {
    category = "Underweight";
  } else if (bmi < 25) {
    category = "Normal weight";
  } else if (bmi < 30) {
    category = "Overweight";
  } else {
    category = "Obese";
  }

  document.getElementById("result").innerText =
    `BMI: ${bmi.toFixed(2)} (${category})`;
}
