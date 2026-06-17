function apprecierTemperature(temperature) {
	if (temperature >= 30) {
		return "Caniculaire";
	} else if (temperature >= 25) {
		return "Chaud";
	} else if (temperature >= 15) {
		return "Doux";
	} else if (temperature >= 0) {
		return "Frais";
	} else if (temperature <= 0) {
		return "Glacial ";
	}
}

console.log(apprecierTemperature(30)); // Résultat attendu : "Caniculaire"
console.log(apprecierTemperature(25)); // Résultat attendu : "Chaud"
console.log(apprecierTemperature(15)); // Résultat attendu : "Doux"
console.log(apprecierTemperature(0)); // Résultat attendu : "Frais"
console.log(apprecierTemperature(-7)); // Résultat attendu : "Glacial"
