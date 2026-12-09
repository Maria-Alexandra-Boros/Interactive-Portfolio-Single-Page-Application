//Functionalitati standard SPA

// Selectăm elementele 
const butoane = document.querySelectorAll(".nav-btn");
const sectiuni = document.querySelectorAll(".sectiune");

//Arată o singură secțiune după id
function arataSectiunea(id) {
  sectiuni.forEach(s => s.classList.add("ascuns"));
  document.getElementById(id).classList.remove("ascuns");
  butoane.forEach(btn => {
    btn.classList.toggle("activ", btn.dataset.sectiune === id);
  });
}

//Legăm funcția de click, pe fiecare buton
butoane.forEach(btn => {
  btn.addEventListener("click", () => {
    arataSectiunea(btn.dataset.sectiune);
  });
});

// Logica pentru incarcarea proiectelor de pe GitHub
const URL_API = "https://api.github.com/users/Maria-Alexandra-Boros/repos?per_page=100";

let proiecte = [];  
const mesajProiecte = document.getElementById("mesaj-proiecte");

async function incarcaProiecte() {
  mesajProiecte.className = "";
  mesajProiecte.textContent = "Se încarcă...";

  try {
    const response = await fetch(URL_API);

    if (response.status === 404) {
      throw new Error("Utilizatorul nu există");
    }
    if (!response.ok) {
      throw new Error(`Eroare HTTP: ${response.status}`);
    }

    proiecte = await response.json();

    console.log(proiecte);  
    mesajProiecte.textContent = "";
  } 
  catch (eroare) 
  {
    mesajProiecte.className = "eroare";
      mesajProiecte.textContent = eroare.message;
  }
}

// carduri proiecte
const listaProiecte = document.getElementById("lista-proiecte");

function creeazaCard(proiect) {
  const card = document.createElement("article");
  card.className = "card";

  const titlu = document.createElement("h3");
  titlu.textContent = proiect.name;

  const descriere = document.createElement("p");
  descriere.textContent = proiect.description || "Fără descriere";

  const stele = document.createElement("p");
  stele.className = "stele";
  stele.textContent = `★ ${proiect.stargazers_count}`;

  card.append(titlu, descriere, stele);

  return card;
}

function afiseazaProiecte(lista) {
  listaProiecte.textContent = "";

  lista.forEach(proiect => {
    listaProiecte.append(creeazaCard(proiect));
  });
}

async function incarcaProiecte() {
  mesajProiecte.className = "";
  mesajProiecte.textContent = "Se încarcă...";

  try {
    const response = await fetch(URL_API);

    if (response.status === 404) {
      throw new Error("Utilizatorul nu există");
    }
    if (!response.ok) {
      throw new Error(`Eroare HTTP: ${response.status}`);
    }

    proiecte = await response.json();

    afiseazaProiecte(proiecte);
    mesajProiecte.textContent = "";
  } catch (eroare) {
    mesajProiecte.className = "eroare";
    if (eroare instanceof TypeError) {
      mesajProiecte.textContent = "Nu se poate conecta la server. Verifică conexiunea la internet.";
    } else {
      mesajProiecte.textContent = eroare.message;
    }
  }
}

incarcaProiecte();