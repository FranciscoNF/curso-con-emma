/*

let texto = "Hola buenos dias";

const hablar = (texto) => {
    speechSynthesis.speak(new SpeechSynthesisUtterance(texto))
}

hablar() 


*/





/*

// Nodos, Elementos y Selectores //


console.log(document.getElementsByTagName("li"));
console.log(document.getElementsByClassName("card"));
console.log(document.getElementsByName("nombre"));


console.log(document.getElementById("menu"));
console.log(document.querySelector("#menu"));

console.log(document.querySelector("a"));


console.log(document.querySelectorAll("a"));


console.log(document.querySelectorAll("a").length);

document.querySelectorAll("a").forEach(el => console.log(el))


console.log(document.querySelector(".card"));


console.log(document.querySelectorAll(".card"));


console.log(document.querySelectorAll(".card")[2]);


console.log(document.querySelectorAll("#menu li"));

*/


//-----------------------------------------------------------------//


/*

// Atributos y Data-DataAttributes //

console.log(document.documentElement.lang);

console.log(document.documentElement.getAttribute("lang"));

console.log(document.querySelector(".link-dom").href);

console.log(document.querySelector(".link-dom").getAttribute("href"));

document.documentElement.lang = "es"
console.log(document.documentElement.lang); 
document.documentElement.setAttribute("lang","es-VEN")
console.log(document.documentElement.lang);

const $linkDOM = document.querySelector(".link-dom")

$linkDOM.setAttribute("target","_blank")
$linkDOM.setAttribute("rel","noopener")
$linkDOM.setAttribute("href","https://www.fcbarcelona.es/es/")
console.log($linkDOM.hasAttribute("rel"))  
$linkDOM.removeAttribute("rel")
console.log($linkDOM.hasAttribute("rel"))  

console.log($linkDOM.getAttribute("data-description"));
console.log($linkDOM.dataset);
console.log($linkDOM.dataset.description);
$linkDOM.setAttribute("data-description","Modelo de Objeto del Documento")
console.log($linkDOM.dataset.description);
$linkDOM.setAttribute("data-description","Visca el Barca y Visca Catalunya") 
console.log($linkDOM.dataset.description); 

*/





//-----------------------------------------------------------------//



 /*


// Estilos y Variables CSS // 



const $linkDOM = document.querySelector(".link-dom")

console.log($linkDOM);

console.log($linkDOM.style);

console.log($linkDOM.getAttribute("style"));


console.log($linkDOM.style.backgroundColor);
console.log($linkDOM.style.color);

console.log(window.getComputedStyle($linkDOM));

$linkDOM.style.setProperty("text-decoration","none")

$linkDOM.style.setProperty("display","block")
$linkDOM.style.width = "20%"
$linkDOM.style.textAlign ="center"
$linkDOM.style.marginLeft = "auto"
$linkDOM.style.marginRight = "auto"
$linkDOM.style.padding = "1rem"
$linkDOM.style.borderRadius = ".5rem"

console.log($linkDOM.getAttribute("style"));

const $html = document.documentElement,
$body = document.body



let varDarkColor = getComputedStyle($html).getPropertyValue("--dark-color"),
varYellowColor = getComputedStyle($html).getPropertyValue("--yellow-color");


console.log(varDarkColor, varYellowColor);


$body.style.backgroundColor = varDarkColor
$body.style.color = varYellowColor

$html.style.setProperty("--dark-color","#000"),
varDarkColor = getComputedStyle($html).getPropertyValue("--dark-color")

$body.style.setProperty("background-color", varDarkColor)

*/

/* 




//-----------------------------------------------------------------//




// Clases CSS //

const $card = document.querySelector(".card ")

console.log($card);

console.log($card.classList);

console.log($card.className);

console.log($card.classList.contains(".rotate-45"));

$card.classList.add("rotate-45")

console.log($card.classList.contains("rotate-45"));

$card.classList.remove("rotate-45")


console.log($card.classList.contains("rotate-45"));

$card.classList.toggle("rotate-45")

console.log($card.classList.contains("rotate-45"));

$card.classList.toggle("rotate-45")

console.log($card.classList.contains("rotate-45"));


$card.classList.toggle("rotate-45")

$card.classList.replace("rotate-45","rotate-135")

$card.classList.add("opacity-80","sepia")

$card.classList.remove("opacity-80","sepia")

$card.classList.toggle("opacity-80","sepia")

*/ 




//----------------------------------------------------------------------//


// Texto y HTML //

/* 

const $whatIsDOM = document.getElementById("que-es");

let texto = `

<p>  
El Modelo de Objetos del Documento <b><i> DOM - (Document Object Model) </i></b> es un API para documentos
HTML Y XML.
</p>
<p>
Este provee una representacion estrutural del documento, permitiendo modificar su contenido 
y presentacion visual mediante el codigo JS 
</p>
<p>
<mark> El DOM no es parte de la especificacion de JavaScript, es una API para los navegadores </mark>
</p> `



// $whatIsDOM.innerText = texto;  NO USAR !!!//

$whatIsDOM.textContent = texto;

$whatIsDOM.innerHTML = texto;

$whatIsDOM.outerHTML = texto;

*/




//----------------------------------------------------------------------//



// DOM Traversing: Recorriendo el DOM //


/* 

const $cards = document.querySelector(".cards")

console.log($cards);

console.log($cards.children);

console.log($cards.children[2]);

console.log($cards.parentElement);

console.log($cards.parentNode);

console.log($cards.firstElementChild);

console.log($cards.lastElementChild);

console.log($cards.previousElementSibling);

console.log($cards.nextElementSibling);

console.log($cards.closest("div"));

console.log($cards.closest("body"));

console.log($cards.children[3].closest("section"));


*/ 



//----------------------------------------------------------------------//



// Creando Elementos y Fragmentos //


/*

const $figure = document.createElement("figure"), 
$img = document.createElement("img"),
$figcaption = document.createElement("figcaption"),
$figcaptionText = document.createTextNode("Real Madrid CF"),
$cards = document.querySelector(".cards")


$img.setAttribute("src","https://w7.pngwing.com/pngs/377/288/png-transparent-real-madrid-c-f-hd-logo-thumbnail.png")
$img.setAttribute("alt", "Real Madrid CF")
$img.setAttribute("width","200")
$img.setAttribute("height","200")
$figure.classList.add("card")

$figcaption.appendChild($figcaptionText)
$figure.appendChild($img)
$figure.appendChild($figcaption)
$cards.appendChild($figure)



// Esta es una Manera de Crear "Nodos" Uno por Uno, pero con innerHTML NO estas creando un Nodo como tal //

$figure2 = document.createElement("figure")

$figure2.innerHTML = `

<img src="https://ciudadccs.info/gestor/archivos/imagenes/blobs/fileblob231115071042.jpg" alt="Barra" width="200" height="200">
<figcaption>Barra</figcaption>
`;


$figure2.classList.add("card")
$cards.appendChild($figure2 )

//-   Otra Tecnica    -//

const estaciones = ["Primavera", "Verano", "Otoño", "Invierno"],
$ul = document.createElement("ul")

document.write("<h3> Estaciones del Año </h3>")

document.body.appendChild($ul)

estaciones.forEach(el => {
    const $li = document.createElement("li");
    $li.textContent = el;
    $ul.appendChild($li)
});


//--   Otra Tecnica   --//

const continentes = ["America", "Africa", "Asia", "Europa", "Oceania"],
$ul2 = document.createElement("ul") 

document.write("<h3> Continentes del Mundo </h3>")
document.body.appendChild($ul2)
$ul2.innerHTML = "" // Si no de inicializa vacia intencionalmente no marca error, tampoco es necesario inicializarla
continentes.forEach(el => {$ul2.innerHTML += `<li>${el}</li>`});



//---   Para renderizar varios elementos (Gran Cantidad)   ---//

//     CREANDO CON "FRAGMENTOS"    //


//La recomendada por Jon, por mejor rendimiento y mejor todo jajajaaja//


const meses = [
"Enero",
"Febrero",
"Marzo",
"Abril",
"Mayo",
"Junio",
"Julio",
"Agosto",
"Septiembre",
"Octubre",
"Noviembre",
"Diciembre"
]

$ul3 = document.createElement("ul")
$fragment = document.createDocumentFragment()

meses.forEach(el => {
   const $li = document.createElement("li");
   $li.textContent = el;
   $fragment.appendChild($li)
});

document.write("<h3> Meses del Año </h3>")
$ul3.appendChild($fragment)
document.body.appendChild($ul3)


 */ 



//----------------------------------------------------------------------//


//      Templates HTML      //

/* 

const $cards = document.querySelector(".cards"),
$template = document.getElementById("template-card").content,
$fragment = document.createDocumentFragment(),
cardContent = [

    {
    title: "La Vinotinto",
    img: "https://1000marcas.net/wp-content/uploads/2024/07/Seleccion-de-futbol-de-Venezuela-Logo-tumb-1280x720.png",
    width: "200",
    height: "200"    
    },

    
    
    {
    title: "Argentina",
    img: "https://e7.pngegg.com/pngimages/965/258/png-clipart-afa-2018-fifa-world-cup-argentina-national-football-team-dream-league-soccer-argentina-team-text-logo-thumbnail.png",
    width: "200",
    height: "200"
    },


    
    {
    title: "Brasil",
    img: "https://e7.pngegg.com/pngimages/761/545/png-clipart-brazil-national-football-team-2018-world-cup-2014-fifa-world-cup-football-logo-sports-thumbnail.png",
    width: "200",
    height: "200" 
    },


    
    {
    title: "España",
    img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSzFvilvCBGc37_M7CJjZFceQxRxwLnO37eg&s",
    width: "200",
    height: "200"
    },


    
    {
    title: "Portugal",
    img: "https://i.pinimg.com/736x/dd/00/3f/dd003f1c3399ca88f366ca89695be171.jpg",
    width: "200",
    height: "200"
    },



    {
    title: "Francia",
    img: "https://upload.wikimedia.org/wikipedia/en/thumb/2/23/French_Football_Federation_logo.svg/1200px-French_Football_Federation_logo.svg.png",
    width: "200",
    height: "200",
    }, 
    
    
    {
    title: "Italia",
    img: "https://upload.wikimedia.org/wikipedia/commons/thumb/e/e2/Federazione_Italiana_Giuoco_Calcio%2C_Logo_2017%2C_4_stars.svg/250px-Federazione_Italiana_Giuoco_Calcio%2C_Logo_2017%2C_4_stars.svg.png",
    width: "200",
    height: "200",
    }
]



cardContent.forEach(el => {

$template.querySelector("img").setAttribute("src", el.img)
$template.querySelector("img").setAttribute("alt", el.title)
$template.querySelector("img").setAttribute("width", el.width)
$template.querySelector("img").setAttribute("height", el.height)
$template.querySelector("figcaption").textContent = el.title

let $clone = document.importNode($template, true)

$fragment.appendChild($clone) 
});

$cards.appendChild($fragment)

*/


//----------------------------------------------------------------------//


//     Modificando Elementos (Old Style)     //

/* 


const $cards = document.querySelector(".cards"),
$newCard = document.createElement("figure");


$newCard.innerHTML = `
<img src="https://static.vecteezy.com/system/resources/previews/014/470/969/non_2x/fifa-official-logo-white-and-blue-symbol-design-abstract-illustration-free-vector.jpg" alt= " Fifa " width="200" height="200">
<figcaption>FIFA</figcaption>
`;

$newCard.classList.add("card")


//$cards.replaceChild($newCard, $cards.children[2])


//$cards.removeChild($cards.lastElementChildren)


//$cards.insertBefore($newCard, $cards.firstElementChild)


//$cards.removeChild($cards.children[4])



//metodo para clonar

/*
const $cloneCards = $cards.cloneNode(true);

document.body.appendChild($cloneCards)

*/



//----------------------------------------------------------------------//



//     Modificando Elementos (Cool Style)     //

//Nuevos metodos, maneras mas "faciles" de incertar en los lugares donde querramos.

/*

const $cards = document.querySelector(".cards"),
$newCard = document.createElement("figure");

/* $newCard.innerHTML = `
<img src="https://static.vecteezy.com/system/resources/previews/014/470/969/non_2x/fifa-official-logo-white-and-blue-symbol-design-abstract-illustration-free-vector.jpg" alt= " Fifa " width="200" height="200">
<figcaption>FIFA</figcaption>
`; 


$newCard.classList.add("card")

*/


/*

$contentCard = `
<img src="https://static.vecteezy.com/system/resources/previews/014/470/969/non_2x/fifa-official-logo-white-and-blue-symbol-design-abstract-illustration-free-vector.jpg" alt= " Fifa " width="200" height="200">
<figcaption></figcaption>
`;


$newCard.classList.add("card")

$newCard.insertAdjacentHTML("beforeend", $contentCard)
$newCard.querySelector("figcaption").insertAdjacentText("afterbegin", "Fifa")
//$cards.insertAdjacentElement("afterbegin", $newCard)

//$cards.prepend($newCard)

//$cards.before($newCard)

//$cards.append($newCard)

//$cards.after($newCard)




//$cards.insertAdjacentElement("beforebegin", $newCard)

//$cards.insertAdjacentElement("afterbegin", $newCard)

//$cards.insertAdjacentElement("beforeend", $newCard)

//$cards.insertAdjacentElement("afterend", $newCard)


*/ 



// La primera forma, como atributo del HTML //

/*

function holaMundo () {
    alert("Hola Mundo")
    console.log(event)
}


// Manejador de Evento Semantico //

/* La limitante que tienen los eventos de tipo semantico es que una ves definido el evento semantico
solo ejecuta una sola funcion */ 

/* 

const $eventoSemantico = document.getElementById("evento-semantico"),
$eventoMultiple = document.getElementById("evento-multiple");


$eventoSemantico.onclick = holaMundo

$eventoSemantico.onclick = function (e) {
    alert("Hola Mundo, Manejador de Eventos Semanticos")
    console.log(e);
    console.log(event);
    
}


// Ahora con el addEventListener //


$eventoMultiple.addEventListener("click", holaMundo)

$eventoMultiple.addEventListener("click", (e) => {
    alert("Hola, manejador de eventos multiple")
    console.log(e);
    console.log(e.type);
    console.log(e.target);
    console.log(event);
})



//   Eventos con Parametros y Remover Eventos   //



function saludar (nombre = "desconocid@") {
    alert(`hola ${nombre}`)
    console.log(event);
    
}

// $eventoMultiple.addEventListener("click", saludar)

 $eventoMultiple.addEventListener("click", function () { saludar()})

 $eventoMultiple.addEventListener("click", function () { saludar("Francisco")})


 //   Para remover Eventos   //

const $eventoRemover = document.getElementById("evento-remover")


const removerDobleClick = function (e) {
alert(`removiento el evento tipo ${e.type}`);
console.log(e);
$eventoRemover.removeEventListener("dblclick", removerDobleClick)   
$eventoRemover.disabled = true; 
}

$eventoRemover.addEventListener("dblclick", removerDobleClick)



*/


//----------------------------------------------------------------------//



//     Flujo de Eventos (Burbuja y Captura)     //



// const $divsEventos = document.querySelectorAll(".eventos-flujo div"),
// $linkEventos = document.querySelector(".eventos-flujo a")

//function flujoEventos (e) {

// console.log(`Hola, te saluda ${this.className}, el click lo origino ${e.target.className}`
// );
// e.stopPropagation()
// }

// console.log($divsEventos);

// $divsEventos.forEach(div => {
// fase de burbuja con 2 parametros o con 3 pero que el tercero sea "false"
// div.addEventListener("click", flujoEventos) 
 
//fase de Captura, con el tercer parametro que diga "true"
//div.addEventListener("click", flujoEventos, true) 

/*
div.addEventListener("click", flujoEventos,{
    capture: true, 
    once: true,
}) */
// });


//fase de Captura, con el tercer parametro que diga "true" //

/* 

$linkEventos.addEventListener("click", (e) => {
alert("Hola soy tu amigo y docente digital, Jonathan Mircha")
e.preventDefault()
e.stopPropagation()
})

*/

// preventDefault & stopPropagation  (ARRIBA ESTA INCLUIDO)//





//      Delegacion de Eventos      //


/* 

const $divsEventos = document.querySelectorAll(".eventos-flujo div"),
$linkEventos = document.querySelector(".eventos-flujo a")


function flujoEventos (e) {
console.log(`Hola, te saluda ${this}, el click lo origino ${e.target.className}`
)
}


document.addEventListener("click", (e) => {
console.log(`Click en`, e.target);

if (e.target.matches(".eventos-flujo div")) {
flujoEventos(e)    
}

if (e.target.matches(".eventos-flujo a")){
alert("Hola soy tu amigo y docente digital, Jonathan Mircha")
e.preventDefault()
}
})



*/ 





//     BOM: Propiedades y Eventos     //


/*

window.addEventListener("resize",(e) =>{
console.clear()
console.log("********Evento Resize******");
console.log(innerWidth);
console.log(innerHeight);
console.log(outerWidth);
console.log(outerHeight);
console.log(e);
})


window.addEventListener("scroll", (e) =>{
console.clear()
console.log("********Evento Scroll******");
console.log(window.scrollX);
console.log(window.scrollY);
console.log(e);
}) 


window.addEventListener("load",(e) =>{
console.log("********Evento Load******");
console.log(window.screenX);
console.log(window.screenY);
console.log(e);
}) 


window.addEventListener("DOMContentLoaded",(e) =>{
console.log("********Evento DOMContentLoad******");
console.log(window.screenX);
console.log(window.screenY);
console.log(e);
}) 


*/ 

//     BOM: Metodos     //


/* 
const $btnAbrir = document.getElementById("abrir-ventana");
$btnCerrar = document.getElementById("cerrar-ventana");
$btnImprimir = document.getElementById("imprimir-ventana");

let ventana;

$btnAbrir.addEventListener("click", (e) => {
 ventana = open("https://jonmircha.com/")
});


$btnCerrar.addEventListener("click", (e) => {
 ventana.close()   
});


$btnImprimir.addEventListener("click", (e) => {
    print()
});

*/ 


/* 

console.log("***** Objeto URL (location) *****");
console.log(location);
console.log(location.origin);
console.log(location.protocol);
console.log(location.host);
console.log(location.hostname);
console.log(location.port);
console.log(location.href);
console.log(location.hash);
console.log(location.search);
console.log(location.pathname);
//location.reaload()

*/


/*

console.log("***** Objeto Historial (history) *****");
console.log(history);
console.log(history.length);
//history.forward()
//history.go()
//history.back()


*/ 


/*


console.log("***** Objeto Navegador (navigator) *****");
console.log(navigator);
console.log(navigator.connection);
console.log(navigator.geolocation);
console.log(navigator.mediaDevices);
console.log(navigator.mimeTypes);
console.log(navigator.onLine);
console.log(navigator.serviceWorker);
console.log(navigator.storage);
console.log(navigator.usb);
console.log(navigator.userAgent);

*/ 






















































