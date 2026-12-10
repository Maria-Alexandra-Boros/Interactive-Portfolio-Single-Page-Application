//Functionalitati standard SPA

// Selectăm elementele 
const buttons = document.querySelectorAll(".nav-btn");
const section = document.querySelectorAll(".section");

//Arată o singură secțiune după id
function showSection(id) {
  section.forEach(s => s.classList.add("hidden"));
  document.getElementById(id).classList.remove("hidden");
  buttons.forEach(btn => {
    btn.classList.toggle("active", btn.dataset.section === id);
  });
}

//Legăm funcția de click, pe fiecare buton
buttons.forEach(btn => {
  btn.addEventListener("click", () => {
    showSection(btn.dataset.section);
  });
});

// Logica pentru incarcarea proiectelor de pe GitHub
const URL_API = "https://api.github.com/users/Maria-Alexandra-Boros/repos?per_page=100";

let projects = [];  
const projectMessage = document.getElementById("message-projects");


// carduri projects
const projectList = document.getElementById("list-projects");

function createCard(project) {
  const card = document.createElement("article");
  card.className = "card";

  const title = document.createElement("h3");
  title.textContent = project.name;

  const description = document.createElement("p");
  description.textContent = project.description || "No description";

  const stars = document.createElement("p");
  stars.className = "stars";
  stars.textContent = `★ ${project.stargazers_count}`;

  card.append(title, description, stars);

  return card;
}

function displayProjects(list) {
  projectList.textContent = "";

  list.forEach(project => {
    projectList.append(createCard(project));
  });
}

//Dropdown de limbaje generat din date

const languageFilter = document.getElementById("filter-language");

function extractLanguages(list) {
  return list
    .map(p => p.language)                      // doar campul language
    .filter(l => l !== null)                   // scoatem null
    .filter((l, i, arr) => arr.indexOf(l) === i) // scoatem dublurile
    .sort();                                   // order alfabetica
}

function generateOptions(limbaje) {
  limbaje.forEach(language => {                  // cate un <option> per language
    const option = document.createElement("option");
    option.value = language;
    option.textContent = language;
    languageFilter.append(option);
  });
}

//cautarea proiectelor dupa language, nume, vechime

const searchField = document.getElementById("search");
const sortSelection = document.getElementById("sort");

function update() {
  // dacă datele nu s au incarcat inca nu facem nimic
  if (projects.length === 0) return;

  // citim valorile curente din inputuri
  const text = searchField.value.toLowerCase().trim();
  const language = languageFilter.value;
  const order = sortSelection.value;

  // array nou pt text si limbaj
  const result = projects.filter(p =>
    p.name.toLowerCase().includes(text) &&
    (language === "all" || p.language === language)
  );

  // sortare dupa data a arrayului nou
  result.sort((a, b) => {
    const dif = new Date(a.created_at) - new Date(b.created_at);
    return order === "new" ? -dif : dif;
  });

  // message pentru listă goală
  projectMessage.className = "";
  projectMessage.textContent = result.length === 0 ? "No project found" : "";

  //reafișăm
  displayProjects(result);
}

// transmitem referinta la functie
searchField.addEventListener("input", update);
languageFilter.addEventListener("change", update);
sortSelection.addEventListener("change", update);

//afisare generala
async function loadProjects() 
{

  projectMessage.className = "";
  projectMessage.textContent = "Loading...";

  try
  {
    const response = await fetch(URL_API);

    if (response.status === 404) 
      {
        throw new Error("User not found");
      } 
    if (!response.ok)
      {
        throw new Error(`error HTTP: ${response.status}`);
      }

    projects = await response.json();

    generateOptions(extractLanguages(projects));
    projectMessage.textContent = "";
    update();
  } 
  catch (error) 
  {
    projectMessage.className = "error";

    if (error instanceof TypeError) 
      {
        projectMessage.textContent = "Cannot connect to server. Please check your internet connection.";
      } 
    else 
      {
        projectMessage.textContent = error.message;
      }
  }

}

///Sectiunea studies and experience
const STORAGE_KEY = "studies";
const studiesForm = document.getElementById("studies-form");
const studiesList = document.getElementById("studies-list");

// date default 
const defaultStudies = 
[
  { id: 1, institution: "NAPA Romania", period: "07/2024 - 09/2024", description: "Junior Programmer" },
  { id: 2, institution: "UNSTPB - Automatic Control and Computer Science", period: "2025 - 2029", description: "Bachelor's degree" },
  { id: 3, institution: "Vasile Alecsandri National College", period: "2021 - 2025", description: "High School Diploma" }
];

// citeste din localStorage sau returneaza defaultStudies daca nu exista
function loadStudies() {
  const text = localStorage.getItem(STORAGE_KEY);

  if (text === null) {
    return defaultStudies;
  }

  try {
    return JSON.parse(text);
  } catch (error) {
    return []; 
  }
}

// salveaza in localStorage
function saveStudies()
{
  localStorage.setItem(STORAGE_KEY, JSON.stringify(studies));
}

// construieste un card pentru fiecare studiu
function createStudyCard(study)
{
  const card = document.createElement("article");
  card.className = "card";

  const institution = document.createElement("h3");
  institution.textContent = study.institution;

  const period = document.createElement("p");
  period.className = "study-period";
  period.textContent = study.period;

  const description = document.createElement("p");
  description.textContent = study.description;

  card.append(institution, period, description);

  return card;
}

// parcurgem lista de studii si afisam cardurile
function displayStudies() {
  studiesList.textContent = "";

  studies.forEach(study => {
    studiesList.append(createStudyCard(study));
  });
}

studiesForm.addEventListener("submit", (event) => {
  // oprim un refresh al paginii
  event.preventDefault();

  // citire si validare valori
  const institutionValue = document.getElementById("institution").value.trim();
  const periodValue = document.getElementById("period").value.trim();
  const descriptionValue = document.getElementById("description").value.trim();

  if (institutionValue === "" || periodValue === "" || descriptionValue === "") {
    return;
  }

  // creare obiect nou si adaugare in array
  const newStudy = {
    id: Date.now(),
    institution: institutionValue,
    period: periodValue,
    description: descriptionValue
  };
  studies.push(newStudy);

  // salvare si reafișare
  saveStudies();
  displayStudies();
  studiesForm.reset();
});

// la încărcarea paginii, citim studiile din localStorage și le afișăm
let studies = loadStudies();
displayStudies();

loadProjects();