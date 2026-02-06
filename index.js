function winLooseRatio(win, loose){
  let wlr = (win - loose);
  return wlr;
}

function getRanking(wlr){
  let ranking = "Noob";
  if (wlr <= 10) {
    ranking = "Ferro";
  } else if ((wlr > 10) && (wlr <= 20)) {
    ranking = "Bronze";
  } else if ((wlr > 20) && (wlr <= 50)) {
    ranking = "Prata";
  } else if ((wlr > 50) && (wlr <= 80)) {
    ranking = "Ouro";
  } else if ((wlr > 80) && (wlr <= 90)) {
    ranking = "Diamante";
  } else if ((wlr > 90) && (wlr <= 100)) {
    ranking = "Lendário";
  }  else if (wlr > 100) {
    ranking = "Imortal";
  }
  return ranking;
}

let userName = "NinjaJiraya";
let userWLR = winLooseRatio(125, 25);
let userRanking = getRanking(userWLR);

console.log(`O Herói **${userName}** tem **${userWLR}** vitórias de saldo, e está no nível **${userRanking}**.`);
