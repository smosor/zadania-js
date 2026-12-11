var ocena = parseInt(prompt("podaj ocene"));
var nazwa;

switch (ocena) {
  case 1:
    nazwa = "niedostateczny";
    break;
  case 2:
    nazwa = "dopuszczający";
    break;
  case 3:
    nazwa = "dostateczny";
    break;
  case 4:
    nazwa = "dobry";
    break;
  case 5:
    nazwa = "bardzo dobry";
    break;
  case 6:
    nazwa = "celujący";
    break;
  default:
    nazwa = null;
}

if (nazwa) {
  console.log("Ocena " + ocena + " to " + nazwa);
} else {
  console.log("nie ma takiej oceny");
}