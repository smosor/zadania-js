var miesiac = 4;
var pora;

switch (miesiac) {
  case 12:
  case 1:
  case 2:
    pora = "zima";
    break;
  case 3:
  case 4:
  case 5:
    pora = "wiosna";
    break;
  case 6:
  case 7:
  case 8:
    pora = "lato";
    break;
  case 9:
  case 10:
  case 11:
    pora = "jesień";
    break;
  default:
    pora = "Błędny numer miesiąca";
}

console.log(pora);