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

//Dropdown de limbaje generat din date

const filtruLimbaj = document.getElementById("filtru-limbaj");

function extrageLimbaje(lista) {
  return lista
    .map(p => p.language)                      // doar campul language
    .filter(l => l !== null)                   // scoatem null
    .filter((l, i, arr) => arr.indexOf(l) === i) // scoatem dublurile
    .sort();                                   // ordine alfabetica
}

function genereazaOptiuni(limbaje) {
  limbaje.forEach(limbaj => {                  // cate un <option> per limbaj
    const optiune = document.createElement("option");
    optiune.value = limbaj;
    optiune.textContent = limbaj;
    filtruLimbaj.append(optiune);
  });
}

//cautarea proiectelor dupa limbaj, nume, vechime

const campCautare = document.getElementById("cautare");
const selectSortare = document.getElementById("sortare");

function actualizeaza() {
  // dacă datele nu s au incarcat inca nu facem nimic
  if (proiecte.length === 0) return;

  // citim valorile curente din inputuri
  const text = campCautare.value.toLowerCase().trim();
  const limbaj = filtruLimbaj.value;
  const ordine = selectSortare.value;

  // array nou pt text si limbaj
  const rezultat = proiecte.filter(p =>
    p.name.toLowerCase().includes(text) &&
    (limbaj === "toate" || p.language === limbaj)
  );

  // sortare dupa data a arrayului nou
  rezultat.sort((a, b) => {
    const diferenta = new Date(a.created_at) - new Date(b.created_at);
    return ordine === "noi" ? -diferenta : diferenta;
  });

  // mesaj pentru listă goală
  mesajProiecte.className = "";
  mesajProiecte.textContent = rezultat.length === 0 ? "Niciun proiect găsit" : "";

  //reafișăm
  afiseazaProiecte(rezultat);
}

// transmitem referinta la functie
campCautare.addEventListener("input", actualizeaza);
filtruLimbaj.addEventListener("change", actualizeaza);
selectSortare.addEventListener("change", actualizeaza);

//afisare generala
async function incarcaProiecte() 
{

  mesajProiecte.className = "";
  mesajProiecte.textContent = "Se încarcă...";

  try
  {
    const response = await fetch(URL_API);

    if (response.status === 404) 
      {
        throw new Error("Utilizatorul nu există");
      } 
    if (!response.ok)
      {
        throw new Error(`Eroare HTTP: ${response.status}`);
      }

    proiecte = await response.json();

    genereazaOptiuni(extrageLimbaje(proiecte));
    mesajProiecte.textContent = "";
    actualizeaza();
  } 
  catch (eroare) 
  {
    mesajProiecte.className = "eroare";

    if (eroare instanceof TypeError) 
      {
        mesajProiecte.textContent = "Nu se poate conecta la server. Verifică conexiunea la internet.";
      } 
    else 
      {
        mesajProiecte.textContent = eroare.message;
      }
  }

}

incarcaProiecte();