function begin() {
    let geheim = Math.floor(Math.random() * 100) + 1;
    let geraden = false;
    let pogingen = 0;

    while (!geraden) {
        let invoer = prompt("Raad een getal van 1 t/m 100:");
        let gok = Number(invoer)
        console.log("gok")
        pogingen++;

        //stopt het spell als er geen numer ge raaden woord
        if (invoer == null || invoer.trim() == "") {
            alert("niet een nummer");
            break;
        }

        if (isNaN(gok)) {
            alert("niet een nummer");
            geraden = true;
        } else if (gok == geheim) {
            alert("goed");
            alert(pogingen);
            geraden = true;
        } else if (gok > geheim) {
            alert("het is een laager getall");
        } else if (gok < geheim) {
            alert("het is een hooger getall");
        }
    }
}