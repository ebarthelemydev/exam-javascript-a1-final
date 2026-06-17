function elementsCommuns(tab1, tab2) {
	let n = [];
	for (let i = 0; i < tab1.length; i++) {
		for (let j = 0; j < tab2.length; j++) {
			if (tab1[i] == tab2[j]) {
				n = tab1[i];
				n = tab2[j];
			}
		}
	}
	return n;
}

console.log(elementsCommuns([1, 2, 3], [2, 3, 4])); // Résultat attendu : [2, 3]
console.log(elementsCommuns([1, 2, 3, 4], [5, 6])); // Résultat attendu : []
console.log(elementsCommuns(["a", "b", "c"], ["c", "a"])); // Résultat attendu : ["a", "c"]
