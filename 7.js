var poprawnyLogin = "user";
var poprawneHaslo = "1234";

// Przypadek 1: poprawne dane
var wpisanyLogin = "jan";
var wpisaneHaslo = "1234";
var isLoggedin = wpisanyLogin === poprawnyLogin && wpisaneHaslo === poprawneHaslo;

if (isLoggedin) {
  console.log("Zalogowano");
} else if (wpisanyLogin !== poprawnyLogin) {
  console.log("Nie ma takiego użytkownika");
} else {
  console.log("Złe hasło");
}

// Przypadek 2: zły login
wpisanyLogin = "Zbyszek";
wpisaneHaslo = "998";
isLoggedin = wpisanyLogin === poprawnyLogin && wpisaneHaslo === poprawneHaslo;

if (isLoggedin) {
  console.log("Zalogowano");
} else if (wpisanyLogin !== poprawnyLogin) {
  console.log("Nie ma takiego użytkownika");
} else {
  console.log("Złe hasło");
}

// Przypadek 3: dobry login, złe hasło
wpisanyLogin = "jan";
wpisaneHaslo = "9999";
isLoggedin = wpisanyLogin === poprawnyLogin && wpisaneHaslo === poprawneHaslo;

if (isLoggedin) {
  console.log("Zalogowano");
} else if (wpisanyLogin !== poprawnyLogin) {
  console.log("Nie ma takiego użytkownika");
} else {
  console.log("Złe hasło");
}