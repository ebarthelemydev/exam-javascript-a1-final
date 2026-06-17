function compterPositifs(tab) {
	for (let i = 0; i < tab.Length; i++) {
		if (tab[i] >= 0) {
			return tab;
		}
	}
}

console.log(compterPositifs([1, -2, -5, 0, 3])); // Résultat attendu : 2
console.log(compterPositifs([4, 8, 15, 16])); // Résultat attendu : 4
console.log(compterPositifs([-1, -2, -3])); // Résultat attendu : 0
