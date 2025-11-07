let nomeHeroi = "Zelda"
let experienciaXP = 5600
let nivelHeroi = "Ferro"

if (experienciaXP <= 1000){
    nivelHeroi = "Ferro";
} else if (experienciaXP <= 2000){
    nivelHeroi = "Bronze";
} else if(experienciaXP <= 5000){
    nivelHeroi = "Prata";
} else if(experienciaXP <= 7000){
    nivelHeroi = "Ouro";
} else if(experienciaXP <= 8000){
    nivelHeroi = "Platina";
} else if(experienciaXP <= 9000){
    nivelHeroi = "Ascendente";
} else if(experienciaXP <= 10000){
        nivelHeroi = "Imortal";
} else{
    nivelHeroi = "Radiante";
}
 console.log("O Herói de nome  " + nomeHeroi + " está no nível de " + nivelHeroi);