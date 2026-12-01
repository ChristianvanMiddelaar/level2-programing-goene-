let Wiskunde = Number(prompt("Cijfer Wiskunde (1.0 - 10.0):"));
let oordeelWiskunde;
 
switch (Math.round(Wiskunde)) {
    case 10:
    case 9:
        oordeelWiskunde = "Uitstekend";
        break;
    case 8:
    case 7:
        oordeelWiskunde = "Goed";
        break;
    case 6:
    case 5:
        oordeelWiskunde = "voldoende";
        break;
    case 4:
    case 3:
        oordeelWiskunde = "onvoldoende";
        break;
    case 2:
    case 1:
        oordeelWiskunde = "voldoende";
}
 
let Nederlands = Number(prompt("Cijfer Nederlands (1.0 - 10.0):"));
let oordeelNederlands;

switch (Math.round(Nederlands)) {
    case 10:
    case 9:
        oordeelNederlands = "Uitstekend";
        break;
    case 8:
    case 7:
        oordeelNederlands = "Goed";
        break;
    case 6:
    case 5:
        oordeelNederlands = "voldoende";
        break;
    case 4:
    case 3:
        oordeelNederlands = "onvoldoende";
        break;
    case 2:
    case 1:
        oordeelNederlands = "voldoende";
}

let Engels = Number(prompt("Cijfer Engels (1.0 - 10.0):"));
let oordeelEngels;

switch (Math.round(Engels)) {
    case 10:
    case 9:
        oordeelEngels = "Uitstekend";
        break;
    case 8:
    case 7:
        oordeelEngels = "Goed";
        break;
    case 6:
    case 5:
        oordeelEngels = "voldoende";
        break;
    case 4:
    case 3:
        oordeelEngels = "onvoldoende";
        break;
    case 2:
    case 1:
        oordeelEngels = "voldoende";
}

let Programmeren = Number(prompt("Cijfer Programmeren (1.0 - 10.0):"));
let oordeelProgrammeren;

switch (Math.round(Programmeren)) {
    case 10:
    case 9:
        oordeelProgrammeren = "Uitstekend";
        break;
    case 8:
    case 7:
        oordeelProgrammeren = "Goed";
        break;
    case 6:
    case 5:
        oordeelProgrammeren = "voldoende";
        break;
    case 4:
    case 3:
        oordeelProgrammeren = "onvoldoende";
        break;
    case 2:
    case 1:
        oordeelProgrammeren = "voldoende";
}

let all = (Wiskunde + Nederlands + Engels + Programmeren);
let total = all / 4 .toFixed(1);
if(total > 5,5 && Wiskunde > 5 && Nederlands > 5 &&  Engels > 5 && Programmeren > 5){
    alert("geslaagt");
    document.getElementById("container").style.backgroundColor = "green";
}else{alert("gezakt");
    document.getElementById("container").style.backgroundColor = "red";
}
alert(total);

document.getElementById("cijferLijstProgrameren").innerHTML = 
`programeren: ${Programmeren}`;
document.getElementById("cijferLijstWiskunde").innerHTML = 
`wiskunde: ${Wiskunde}`;
document.getElementById("cijferLijstEngels").innerHTML = 
`Engls: ${Engels}`;
document.getElementById("cijferLijstNederlands").innerHTML = 
`Nederlands: ${Nederlands}`;