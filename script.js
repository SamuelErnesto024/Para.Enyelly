const stars = document.getElementById("stars");
const overlay = document.getElementById("overlay");
const title = document.getElementById("planetTitle");
const description = document.getElementById("planetDescription");
const photo = document.getElementById("photo");
const closeBtn = document.getElementById("close");

const texts = {

Sol:
"El corazón de nuestro pequeño universo. Sin él no existiría nada de lo que ves.",

Mercurio:
"El planeta más cercano al Sol.",

Venus:
"El planeta más brillante del cielo nocturno.",

Tierra:
"Nuestro hogar, el planeta azul.",

Marte:
"El planeta rojo, destino de futuras misiones espaciales.",

Júpiter:
"El gigante gaseoso del Sistema Solar.",

Saturno:
"El rey de los anillos.",

Urano:
"Un gigante helado que gira de lado.",

Neptuno:
"El planeta más lejano del Sistema Solar.",

Luna:
`No se dibujar ni hacer muchas manualidades, aparte de que estamos lejos para llevartelas, peeeero te traje la luna con programación dedicandote un poco de mi tiempo ya que estas de mal humor hoy, ojalá te sirva para alegrarte la noche. ❤️`
};


// Crear estrellas

for(let i=0;i<450;i++){

const star=document.createElement("div");

star.className="star";

star.style.left=Math.random()*100+"vw";

star.style.top=Math.random()*100+"vh";

star.style.animationDuration=(1+Math.random()*4)+"s";

star.style.opacity=Math.random();

stars.appendChild(star);

}



// Estrellas fugaces

setInterval(()=>{

const shoot=document.createElement("div");

shoot.className="shootingStar";

shoot.style.left=Math.random()*100+"vw";

shoot.style.top="-100px";

document.body.appendChild(shoot);

setTimeout(()=>{

shoot.remove();

},3000);

},4000);




// Abrir objetos

document.querySelectorAll(".celestial").forEach(item=>{

item.addEventListener("click",()=>{

const name=item.dataset.name;

overlay.style.display="flex";

title.innerHTML=name;

description.innerHTML=texts[name];

photo.style.display="none";

document.getElementById("planetView").classList.remove("bigMoon");

document.querySelectorAll(".heart").forEach(h=>h.remove());

if(name==="Luna"){

title.innerHTML="🌙 Enyelly";

photo.style.display="block";

document.getElementById("planetView").classList.add("bigMoon");

crearCorazones();

escribirTitulo();

}

});

});




// Cerrar

closeBtn.onclick=()=>{

overlay.style.display="none";

};




// Corazones

function crearCorazones(){

for(let i=0;i<35;i++){

const heart=document.createElement("div");

heart.className="heart";

heart.innerHTML=["❤️","💖","✨","🌙"][Math.floor(Math.random()*4)];

heart.style.left=Math.random()*90+"%";

heart.style.top="100%";

heart.style.fontSize=(20+Math.random()*30)+"px";

heart.style.animationDuration=(4+Math.random()*5)+"s";

document.getElementById("planetView").appendChild(heart);

}

}




// Máquina de escribir

function escribirTitulo(){

let texto="🌙 Enyelly";

title.innerHTML="";

let i=0;

const efecto=setInterval(()=>{

title.innerHTML+=texto.charAt(i);

i++;

if(i>=texto.length){

clearInterval(efecto);

}

},120);

}




// Nebulosas de colores

for(let i=0;i<8;i++){

const nebula=document.createElement("div");

nebula.style.position="fixed";

nebula.style.width="400px";

nebula.style.height="400px";

nebula.style.borderRadius="50%";

nebula.style.filter="blur(100px)";

nebula.style.opacity=".15";

nebula.style.left=Math.random()*100+"vw";

nebula.style.top=Math.random()*100+"vh";

nebula.style.background=[
"cyan",
"purple",
"pink",
"blue"
][Math.floor(Math.random()*4)];

nebula.style.zIndex="-1";

document.body.appendChild(nebula);

}




// Movimiento de los planetas

let angle=0;

setInterval(()=>{

angle+=0.002;

document.querySelector(".mercury").style.transform=
`translate(${Math.cos(angle*8)*30}px,${Math.sin(angle*8)*30}px)`;

document.querySelector(".venus").style.transform=
`translate(${Math.cos(angle*6)*50}px,${Math.sin(angle*6)*50}px)`;

document.querySelector(".earth").style.transform=
`translate(${Math.cos(angle*5)*70}px,${Math.sin(angle*5)*70}px)`;

document.querySelector(".moon").style.transform=
`translate(${Math.cos(angle*15)*18}px,${Math.sin(angle*15)*18}px)`;

document.querySelector(".mars").style.transform=
`translate(${Math.cos(angle*4)*90}px,${Math.sin(angle*4)*90}px)`;

document.querySelector(".jupiter").style.transform=
`translate(${Math.cos(angle*2)*110}px,${Math.sin(angle*2)*110}px)`;

document.querySelector(".saturn").style.transform=
`translate(${Math.cos(angle*1.8)*140}px,${Math.sin(angle*1.8)*140}px)`;

document.querySelector(".uranus").style.transform=
`translate(${Math.cos(angle*1.4)*170}px,${Math.sin(angle*1.4)*170}px)`;

document.querySelector(".neptune").style.transform=
`translate(${Math.cos(angle)*200}px,${Math.sin(angle)*200}px)`;

},16);