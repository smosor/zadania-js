var poprawnyLogin = "user";
var poprawneHaslo = "1234";

// prawidlowe dane
var wpisanyLogin = "user";
var wpisaneHaslo = "1234";
var isLoggedin = wpisanyLogin === poprawnyLogin && wpisaneHaslo === poprawneHaslo;

if (isLoggedin) {
  console.log("Zalogowano");
} else if (wpisanyLogin !== poprawnyLogin) {
  console.log("Nie ma takiego użytkownika");
} else {
  console.log("Złe hasło");
}

// zly login i haslo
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

// tylko login zle haslo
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