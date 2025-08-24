/**
 * @typedef Party
 * @property {number} id
 * @property {string} name
 * @property {string} description
 * @property {string} date
 * @property {string} location
 */

// === Constants ===
const BASE = "https://fsa-crud-2aa9294fe819.herokuapp.com/api";
const COHORT = "/2507-ftb-ct-web-pt-a";
const RESOURCE = "/events"
const API =  BASE + COHORT + RESOURCE;

// === State ===
let parties = [];
let selectedParty;

// Updates state with all parties from the API
async function getParties() {
  try {
    const response = await fetch(API);
    const partyList = await response.json();

    parties = partyList.data;
  } catch (error) {
    console.error("Failed to fetch parties list");
    console.error(error);
  }
}

// Updates state with a single party from the API
async function getParty(id) {
  try {
    const response = await fetch(API + "/" + id);
    const party = await response.json();

    selectedParty = party.data;
  } catch (error) {
    console.error("Failed to fetch selected artist");
  }
  render();
}

// === Components ===

function PartyListItem(party) {
  const listItem = document.createElement("li");

  listItem.innerHTML = `
    <a href="#selected" id="${party.id}">${party.name}</a>
  `;
    listItem.addEventListener("click", (event) =>{
    event.preventDefault();
    const partyId = event.target.id;
    getParty(partyId);
  });
  return listItem;
}

// A list of names of all the parties
function PartyList() {
  const unorderedList = document.createElement("ul")
  unorderedList.classList.add("lineup");

  const listItems = parties.map((party) => {
    return PartyListItem(party);
  });

  unorderedList.append(...listItems);
  return unorderedList;
}

// Detailed information about the selected party
function PartyDetails() {
  if (!selectedParty) {
    const p = document.createElement("p");
    p.textContent = "Please select a party to learn more";
    return p;
  }

  const section = document.createElement("section");
  section.classList.add("party");

  section.innerHTML = `
  <h3>${selectedParty.name} #${selectedParty.id}</h3>
  <p>Description: ${selectedParty.description}</p>
  <p>Location: ${selectedParty.location}</p>
  <p>Date: ${selectedParty.date}</p>
  `;
  return section;
}

// === Render ==
function render() {
  const $app = document.querySelector("#app");
  $app.innerHTML =`
    <h1>Party Planner</h1>
    <main>
      <section>
      <h2>Upcoming Parties</h2>
      <UpcomingParties></UpcomingParties>
      </section>
      <section>
      <h2>Party Details</h2>
      <PartyDetails></PartyDetails>
      </section>
    </main>
  `;
  $app.querySelector("UpcomingParties").replaceWith(PartyList());
  $app.querySelector("PartyDetails").replaceWith(PartyDetails())
}

async function init() {
  await getParties();
  render();
}

init();

