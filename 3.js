var jajka = 40;
var pudelko = 6;
var reszta = jajka % pudelko;
var pelne = (jajka - reszta) / pudelko;

console.log("Pełnych pudełek: " + pelne);
console.log("Zostało jajek: " + reszta);