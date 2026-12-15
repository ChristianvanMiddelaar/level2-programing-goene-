let naam = "Sarah";
let score = 450;

function go(){
document.getElementById("zin1").innerHTML = ("Wekom " + naam + ", je score is " + score + "punten!");
let zin2 = ("Wekom " .concat(naam) + ", je score is " .concat(score) + " punten!");
document.getElementById("zin2").innerHTML = zin2;
document.getElementById("zin3").innerHTML = (`Wekom ${naam}, je score is ${score} punten!`);

if(zin1 === zin3){
    alert("goed");
}else{alert("not goed");}
}

//ik vind zin3 het makelijkste om te lezen