var cena = 24.5;
var ilosc = 5;
var wartosc = cena * ilosc;
console.log("Do zapłaty: " + wartosc + " zł");

if (wartosc > 100) {
  wartosc = wartosc - wartosc * 0.1;
  console.log("Rabat 10%! Po rabacie: " + wartosc + " zł");
}