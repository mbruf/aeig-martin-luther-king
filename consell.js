const caixa=document.querySelector(".consell");
const caps=CONSELL[caixa.dataset.branca]||[];
if(!caps.length) caixa.textContent="Aviat presentarem l’equip del curs "+CURS+".";
for(const c of caps){
  const fig=document.createElement("figure"), peu=document.createElement("figcaption");
  if(c.foto){const i=document.createElement("img");i.src="imatges/"+c.foto;i.alt=c.nom;fig.append(i);}
  peu.textContent=c.nom;fig.append(peu);caixa.append(fig);
}
