const szoveg = document.getElementById("szoveg");
const gomb = document.getElementById("gomb");
const gombnyo = document.getElementById("pointer");
let szam = document.getElementById("pontszam");

let kartyaertek = Math.floor(Math.random() * (22 - 4) + 4);
console.log(kartyaertek);

function huzas(){
    
    let aszok = 0;
    let kiralyok = 0;
    let damak = 0;
    let bubik = 0;
    let tizesek = 0;
    let kilencesek = 0;
    let nyolcasok = 0;
    let hetesek = 0;
    let hatosok = 0;
    let otosok = 0;
    let negyesek = 0;
    let harmasok = 0;
    let kettesek = 0;

    let huzottlap = Math.floor(Math.random() * (11 - 2) + 2);
    let jelenlap = huzottlap;

    if(huzottlap === 2 && kettesek != 4){
        kettesek++;
    }else{
        do{
            ujhuzas = Math.floor(Math.random() * (11 - 2) + 2);
        }while(ujhuzas===2);
        jelenlap = ujhuzas;
    }

} 

console.log(huzas());

gomb.addEventListener("click", () => {
    szoveg.textContent = "csicskaa";
    szoveg.classList.toggle("kiemelt");
});

function valto() {
    var element = document.body;
    element.classList.toggle("dark");
}

