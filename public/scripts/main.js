function prochainePage(choix) {

    document.getElementById("titre").textContent = choix.titre
    document.getElementById("texte").textContent = choix.texte
}

function premierePage() {
    document.getElementById("titre").textContent = defaut.titre
    document.getElementById("texte").textContent = defaut.texte
}

let choix1 = {
    titre : "Le jour se couche",
    texte : "Vous avez décidé de mourir", 
} 


let choix2 = {
    titre : "Un nouveau jour se lève",
    texte : "Vous vivez un jour de plus", 
} 

let defaut = {
    titre : "Le jour se lève",
    texte : "Vous vous réveillez. Seul. Dans les bois. Vous sentez la froideur du vent caresser votre peau, au loin, une cabane vous juge du regard.",
}

console.log(choix1.texte)