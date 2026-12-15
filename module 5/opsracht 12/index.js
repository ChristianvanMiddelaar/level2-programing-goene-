function begin(){
let geheim = Math.floor(Math.random() * 100) + 1;
let geraden = false;
let pogingen = 0;
 
while (!geraden) {
    let gok = Number(prompt("Raad een getal van 1 t/m 100:"));
    pogingen++;

    if(gok == NaN){
        alert("niet een nummer")
        geraden = true
    }
    
    if(gok == geheim){
        alert("goed");
        alert(pogingen);
        geraden = true;
    }else if(gok > geheim){
        alert("het is een laager getall");
    }else if(gok < geheim){
        alert("het is een hooger getall");
    }

    // Vergelijk gok met geheim en geef een hint
}}