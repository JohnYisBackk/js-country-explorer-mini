"use strict";

/* ========================================== */
/* SELECT ELEMENTS */
/* ========================================== */

const navLinks = document.querySelectorAll(".nav-link");

const searchInput = document.querySelector("#searchInput");
const filterButtons = document.querySelectorAll(".filter-btn");

const countriesGrid = document.querySelector("#countriesGrid");
const countryCountValue = document.querySelector("#countryCountValue");

const loadingState = document.querySelector("#loadingState");
const errorState = document.querySelector("#errorState");
const emptyState = document.querySelector("#emptyState");
const retryBtn = document.querySelector("#retryBtn");

/* ========================================== */
/* STATE */
/* ========================================== */

const COUNTRIES_API =
  "https://raw.githubusercontent.com/mledoze/countries/master/countries.json";

const POPULATION_API =
  "https://raw.githubusercontent.com/samayo/country-json/master/src/country-by-population.json";

let countries = [];

let searchQuery = "";

let activeRegion = "all";

/* ========================================== */
/* API - FETCH COUNTRIES */
/* ========================================== */

async function fetchCountries() {
  showLoading();

  try {
    const [countriesResponse, populationResponse] = await Promise.all([
      fetch(COUNTRIES_API),
      fetch(POPULATION_API),
      delay(1500),
    ]);

    if (!countriesResponse.ok || !populationResponse.ok) {
      throw new Error(" Failed to fetch countries...");
    }

    const countriesData = await countriesResponse.json();
    const populationData = await populationResponse.json();

    if (!Array.isArray(countriesData) || !Array.isArray(populationData)) {
      throw new Error("Invalid countries or population data...");
    }

    countries = countriesData.map((country) => {
      const match = populationData.find(
        (item) => item.country === country.name.common,
      );

      return {
        ...country,
        population: match?.population ?? null,
      };
    });

    renderCountries();
  } catch (error) {
    console.error("Failed to fetch countries...", error);
    showError();
  }
}

/* ========================================== */
/* STICKY HEADER */
/* ========================================== */

function updateHeader() {
  const header = document.querySelector(".header");

  header.classList.toggle("scrolled", window.scrollY > 50);
}

/* ========================================== */
/* NAVIGATION */
/* ========================================== */

function activeNavigate(link) {
  navLinks.forEach((navLink) => {
    navLink.classList.remove("active");
  });

  link.classList.add("active");
}

/* ========================================== */
/* SEARCH & FILTERS */
/* ========================================== */

function filterCountries() {
  return countries.filter((country) => {
    const matchesName = country.name.common
      .toLowerCase()
      .includes(searchQuery.toLowerCase());

    const matchesRegion =
      activeRegion === "all" || country.region === activeRegion;

    return matchesName && matchesRegion;
  });
}

function changeRegion(button) {
  activeRegion = button.dataset.region;

  filterButtons.forEach((item) => {
    item.classList.remove("active");
    item.setAttribute("aria-pressed", "false");
  });

  button.classList.add("active");
  button.setAttribute("aria-pressed", "true");

  renderCountries();
}

/* ========================================== */
/* RENDER COUNTRIES */
/* ========================================== */

function renderCountries() {
  countriesGrid.innerHTML = "";

  const filteredCountries = filterCountries();

  filteredCountries.forEach((country) => {
    const card = document.createElement("article");
    card.className = "country-card";

    const name = country.name.common;
    const flag = `https://flagcdn.com/${country.cca2.toLowerCase()}.svg`;
    const region = country.region;
    const capital = country.capital?.[0] ?? "N/A";
    const population = country.population?.toLocaleString("en-US") ?? "N/A";
    const area = country.area.toLocaleString("en-US");

    card.innerHTML = `
     <div class="country-flag">
  <img src="${flag}" alt="${name} flag" loading="lazy" />
</div>

<div class="country-info">
  <div class="country-card-header">
    <h3>${name}</h3>
    <span class="region-badge" data-region="${region}">
    ${region}
    </span>
  </div>

  <div class="country-details">
    <p>
      <i data-lucide="map-pin"></i>
      <span>Capital:</span>
      <strong>${capital}</strong>
    </p>

    <p>
      <i data-lucide="users"></i>
      <span>Population:</span>
      <strong>${population}</strong>
    </p>

    <p>
      <i data-lucide="expand"></i>
      <span>Area:</span>
      <strong>${area} km²</strong>
    </p>
  </div>
</div> 
    `;

    countriesGrid.appendChild(card);
  });

  countryCountValue.textContent = `${filteredCountries.length} Countries`;

  loadingState.hidden = true;
  errorState.hidden = true;
  emptyState.hidden = filteredCountries.length > 0;

  lucide.createIcons();
}

/* ========================================== */
/* LOADING / ERROR STATES */
/* ========================================== */

function showLoading() {
  loadingState.hidden = false;
  errorState.hidden = true;
  emptyState.hidden = true;
  countriesGrid.innerHTML = "";
  countryCountValue.textContent = "0 Countries";
}

function showError() {
  loadingState.hidden = true;
  errorState.hidden = false;
  emptyState.hidden = true;
  countriesGrid.innerHTML = "";
  countryCountValue.textContent = "0 Countries";
}

function delay(ms) {
  return new Promise((resolve) => {
    setTimeout(resolve, ms);
  });
}

/* ========================================== */
/* EVENT LISTENERS */
/* ========================================== */

window.addEventListener("scroll", updateHeader, { passive: true });

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    activeNavigate(link);
  });
});

searchInput.addEventListener("input", (event) => {
  searchQuery = event.target.value.trim();

  renderCountries();
});

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    changeRegion(button);
  });
});

retryBtn.addEventListener("click", fetchCountries);

/* ========================================== */
/* INITIALIZE APP */
/* ========================================== */

function initApp() {
  lucide.createIcons();
  fetchCountries();
  updateHeader();
}

initApp();
