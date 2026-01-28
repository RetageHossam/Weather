// Global variables
let data;
let capitalCity;
let dataInfo;
let intervalId;
let savedHoliData;
let savedData;
let savedEvent;
let id = Math.random().toString(16).slice(2);
const customSelect = document.getElementById("global-country-custom");
const trigger = document.querySelector(".custom-select-trigger");
const dropdown = document.querySelector(".custom-select-dropdown");
const cityDropdown = document.querySelectorAll(".simple-select-dropdown");
const triggerCity = document.querySelectorAll(".simple-select-trigger");
const selectedDest = document.getElementById("selected-destination");
const globalCount = document.getElementById("global-country");
const globalDisplay = document.querySelector(".custom-select-options");
const selectedText = document.querySelector(".custom-select-trigger");
const customSelectSearch = document.querySelector("input");
const dashBoardInfo = document.getElementById("dashboard-country-info");
const cancletBtn = document.querySelector(".selected-destination");
const btnExplore = document.querySelector(".btn-explore");
const navItems = document.querySelectorAll(".nav-item");
const views = document.querySelectorAll(".view");
const pageTitle = document.getElementById("page-title");
const plansContent = document.getElementById("plans-content");
const eventsContent = document.getElementById("events-content");
const planFilter = document.querySelectorAll(".plan-filter");
const holidays = JSON.parse(localStorage.getItem("planContent"));
const events = JSON.parse(localStorage.getItem("eventData"));
const longWeekends = JSON.parse(localStorage.getItem("LongData"));
const savedAll = document.getElementById("filter-all-count");
const statSaved = document.getElementById("stat-saved");
let filterHolidayCount = document.getElementById("filter-holiday-count");
let filterEventCount = document.getElementById("filter-event-count");
let filterLwCount = document.getElementById("filter-lw-count");
let holiArr = [];
let arr = [];
let arrNews = [];
const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
const months = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

const simpleSelectOption = document.querySelectorAll(
  "#global-year-simple .simple-select-option",
);

if (localStorage.getItem("planContent")) {
  displaySavedHoliday();
}

if (localStorage.getItem("LongData")) {
  displaySavedLongWeekends();
}

if (localStorage.getItem("eventData")) {
  displaySavedEvent();
}

//Start Navigate SideBar
navItems.forEach((item) => {
  item.addEventListener("click", (e) => {
    e.preventDefault();

    const viewName = item.dataset.view;
    const targetView = document.getElementById(`${viewName}-view`);

    // remove active from all
    navItems.forEach((nav) => nav.classList.remove("active"));
    views.forEach((view) => view.classList.remove("active"));

    // add active to selected
    item.classList.add("active");
    targetView.classList.add("active");

    // change page title
    pageTitle.textContent = item.innerText.trim();
  });
});
//End Navigate SideBar

trigger.addEventListener("click", function () {
  trigger.classList.toggle("open");
  dropdown.classList.toggle("open");
});
for (let i = 0; i < triggerCity.length; i++) {
  triggerCity[i].addEventListener("click", function () {
    triggerCity[i].classList.toggle("open");
    cityDropdown[i].classList.toggle("open");
  });
}
// DashBoard///
(async function getAvailableCountry() {
  let response = await fetch("https://date.nager.at/api/v3/AvailableCountries");

  if (response.ok) {
    data = await response.json();
    displayAvailableCountry(data);
  }
})();

function displayAvailableCountry(dataArray) {
  let cartona = ``;
  for (let i = 0; i < dataArray.length; i++) {
    cartona += `
        <div class="custom-select-options ">
            <div class="country-item" style="margin: 12px;">
                <img src="https://flagcdn.com/w40/${dataArray[i].countryCode.toLowerCase()}.png" 
                     alt="${dataArray[i].countryCode}" 
                     class="flag-img" 
                     onerror="this.style.display='none'" 
                     style="width: 30px; height: auto; margin-right: 8px;">
                <span class="country-name">${dataArray[i].name}</span>
                <span class="country-code" style="margin-left: auto;">${dataArray[i].countryCode}</span>
            </div>
            </div>
        `;
  }
  globalDisplay.innerHTML = cartona;
}
let countryCode;
globalDisplay.addEventListener("click", function (e) {
  // to get div named country-item
  const item = e.target.closest(".country-item");
  const countryDetails = item.querySelector(".country-name").innerText;
  const FlagCity = item.querySelector("img").src;

  countryCode = item.querySelector(".country-code").innerText;
  let cartona = `
         <span class="flag"><img src="${FlagCity}" alt="AX" class="flag-img" onerror="this.style.display='none'"></span>
    <span>${countryDetails}</span>
    <i class="arrow" data-fa-i2svg=""><svg class="svg-inline--fa fa-chevron-down" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="chevron-down" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M233.4 406.6c12.5 12.5 32.8 12.5 45.3 0l192-192c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L256 338.7 86.6 169.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3l192 192z"></path></svg></i>
`;

  selectedText.innerHTML = cartona;
  selectedDest.classList.remove("hidden");
  selectedDest.innerHTML = `
        <div class="selected-flag">
                  <img id="selected-country-flag" src="${FlagCity}" alt="AL">
                </div>
                <div class="selected-info">
                  <span class="selected-country-name" id="selected-country-name">${countryDetails}</span>
              <span class="selected-city-name" id="selected-city-name">${capitalCity ? capitalCity : ""}</span>
                </div>
                <button class="clear-selection-btn" >
                  <i data-fa-i2svg=""><svg class="svg-inline--fa fa-xmark" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="xmark" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M342.6 150.6c12.5-12.5 12.5-32.8 0-45.3s-32.8-12.5-45.3 0L192 210.7 86.6 105.4c-12.5-12.5-32.8-12.5-45.3 0s-12.5 32.8 0 45.3L146.7 256 41.4 361.4c-12.5 12.5-12.5 32.8 0 45.3s32.8 12.5 45.3 0L192 301.3 297.4 406.6c12.5 12.5 32.8 12.5 45.3 0s12.5-32.8 0-45.3L237.3 256 342.6 150.6z"></path></svg></i>
                </button>
  `;
  citySelection(countryCode);
});

cancletBtn.addEventListener("click", function () {
  dashBoardInfo.innerHTML = `
      <div class="country-info-placeholder >
        <div class="placeholder-icon">
          <i data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="globe" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"></path></svg></i>
        </div>
        <p class="text-center">Select a country to view detailed information</p>
      </div>`;

  cancletBtn.classList.add("hidden");
  const Toast = Swal.mixin({
    toast: true,
    position: "bottom-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: false,
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    },
  });
  Toast.fire({
    icon: "info",
    title: "Selection cleared",
  });
});

async function citySelection(countryCode) {
  let response = await fetch(
    `https://restcountries.com/v3.1/alpha/${countryCode}`,
  );
  console.log(response);
  if (response.ok) {
    dataInfo = await response.json();
    console.log(dataInfo);

    capitalCity = dataInfo[0].capital;

    displayCitySelection(capitalCity);
    fetchHoliday(countryCode);
    fetchWeekend(countryCode);
    fetchEvents(capitalCity, countryCode);
    fetchCountry(capitalCity);
    document.querySelector(".view-header-span").innerHTML =
      dataInfo[0].name.common;
    document.querySelector(".current-selection-badge").innerHTML = `
       <img id="holidays-flag" src=${dataInfo[0].flags.png} alt="" class="selection-flag" style="display: block;">
                <span id="holidays-country-name">${dataInfo[0].name.common}</span>
                <span class="selection-year" id="holidays-year-display">2026</span>
    `;
    document.querySelector(".events-span").innerHTML = capitalCity;
    document.querySelector(".weather-span").innerHTML = capitalCity;
  }
}

btnExplore.addEventListener("click", function () {
  displayCityInfo(dataInfo);
  if (intervalId) {
    clearInterval(intervalId);
  }

  displayTime();

  intervalId = setInterval(displayTime, 1000);
  const Toast = Swal.mixin({
    toast: true,
    position: "bottom-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: false,
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    },
  });
  Toast.fire({
    icon: "success",
    title: `Exploring ${capitalCity}!`,
  });
});

function displayCityInfo(data) {
  const currency = Object.values(data[0].currencies)[0];
  const currencyName = currency.name;
  const currencySymbol = currency.symbol;
  const language = Object.values(data[0].languages)[0];
  const maps = Object.values(data[0].maps)[0];
  dashBoardInfo.innerHTML = `
       <div class="dashboard-country-header">
            <img src="https://flagcdn.com/w160/${data[0].cca2.toLowerCase()}.png" alt="Flag" class="dashboard-country-flag">
            <div class="dashboard-country-title">
              <h3>${data[0].name.common}</h3>
              <p class="official-name">${data[0].name.official}</p>
              <span class="region"><i class="fa-solid fa-location-dot"></i> ${data[0].region} • ${data[0].subregion}</span>
            </div>
        </div>
        <div class="dashboard-local-time">
            <div class="local-time-display">
              <i class="fa-solid fa-clock"></i>
              <span class="local-time-value" id="country-local-time">${intervalId}</span>
              <span class="local-time-zone">${data[0].timezones[0]}</span>
            </div>
        </div>
        <div class="dashboard-country-grid">
      <div class="dashboard-country-detail">
        <i data-fa-i2svg="">
        <svg class="svg-inline--fa fa-building-columns" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="building-columns" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M243.4 2.6l-224 96c-14 6-21.8 21-18.7 35.8S16.8 160 32 160v8c0 13.3 10.7 24 24 24H456c13.3 0 24-10.7 24-24v-8c15.2 0 28.3-10.7 31.3-25.6s-4.8-29.9-18.7-35.8l-224-96c-8-3.4-17.2-3.4-25.2 0zM128 224H64V420.3c-.6 .3-1.2 .7-1.8 1.1l-48 32c-11.7 7.8-17 22.4-12.9 35.9S17.9 512 32 512H480c14.1 0 26.5-9.2 30.6-22.7s-1.1-28.1-12.9-35.9l-48-32c-.6-.4-1.2-.7-1.8-1.1V224H384V416H344V224H280V416H232V224H168V416H128V224zM256 64a32 32 0 1 1 0 64 32 32 0 1 1 0-64z"></path></svg></i>
        <span class="label">Capital</span>
        <span class="value">${data[0].capital}</span>
      </div>
      
      <div class="dashboard-country-detail">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-users" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="users" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 640 512" data-fa-i2svg=""><path fill="currentColor" d="M144 0a80 80 0 1 1 0 160A80 80 0 1 1 144 0zM512 0a80 80 0 1 1 0 160A80 80 0 1 1 512 0zM0 298.7C0 239.8 47.8 192 106.7 192h42.7c15.9 0 31 3.5 44.6 9.7c-1.3 7.2-1.9 14.7-1.9 22.3c0 38.2 16.8 72.5 43.3 96c-.2 0-.4 0-.7 0H21.3C9.6 320 0 310.4 0 298.7zM405.3 320c-.2 0-.4 0-.7 0c26.6-23.5 43.3-57.8 43.3-96c0-7.6-.7-15-1.9-22.3c13.6-6.3 28.7-9.7 44.6-9.7h42.7C592.2 192 640 239.8 640 298.7c0 11.8-9.6 21.3-21.3 21.3H405.3zM224 224a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zM128 485.3C128 411.7 187.7 352 261.3 352H378.7C452.3 352 512 411.7 512 485.3c0 14.7-11.9 26.7-26.7 26.7H154.7c-14.7 0-26.7-11.9-26.7-26.7z"></path></svg></i>
        <span class="label">Population</span>
        <span class="value">${data[0].population}</span>
      </div>
      
      <div class="dashboard-country-detail">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-ruler-combined" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="ruler-combined" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M.2 468.9C2.7 493.1 23.1 512 48 512l96 0 320 0c26.5 0 48-21.5 48-48l0-96c0-26.5-21.5-48-48-48l-48 0 0 80c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-80-64 0 0 80c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-80-64 0 0 80c0 8.8-7.2 16-16 16s-16-7.2-16-16l0-80-80 0c-8.8 0-16-7.2-16-16s7.2-16 16-16l80 0 0-64-80 0c-8.8 0-16-7.2-16-16s7.2-16 16-16l80 0 0-64-80 0c-8.8 0-16-7.2-16-16s7.2-16 16-16l80 0 0-48c0-26.5-21.5-48-48-48L48 0C21.5 0 0 21.5 0 48L0 368l0 96c0 1.7 .1 3.3 .2 4.9z"></path></svg></i>
        <span class="label">Area</span>
        <span class="value">${data[0].area} km²</span>
      </div>
      
      <div class="dashboard-country-detail">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-globe" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="globe" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M352 256c0 22.2-1.2 43.6-3.3 64H163.3c-2.2-20.4-3.3-41.8-3.3-64s1.2-43.6 3.3-64H348.7c2.2 20.4 3.3 41.8 3.3 64zm28.8-64H503.9c5.3 20.5 8.1 41.9 8.1 64s-2.8 43.5-8.1 64H380.8c2.1-20.6 3.2-42 3.2-64s-1.1-43.4-3.2-64zm112.6-32H376.7c-10-63.9-29.8-117.4-55.3-151.6c78.3 20.7 142 77.5 171.9 151.6zm-149.1 0H167.7c6.1-36.4 15.5-68.6 27-94.7c10.5-23.6 22.2-40.7 33.5-51.5C239.4 3.2 248.7 0 256 0s16.6 3.2 27.8 13.8c11.3 10.8 23 27.9 33.5 51.5c11.6 26 20.9 58.2 27 94.7zm-209 0H18.6C48.6 85.9 112.2 29.1 190.6 8.4C165.1 42.6 145.3 96.1 135.3 160zM8.1 192H131.2c-2.1 20.6-3.2 42-3.2 64s1.1 43.4 3.2 64H8.1C2.8 299.5 0 278.1 0 256s2.8-43.5 8.1-64zM194.7 446.6c-11.6-26-20.9-58.2-27-94.6H344.3c-6.1 36.4-15.5 68.6-27 94.6c-10.5 23.6-22.2 40.7-33.5 51.5C272.6 508.8 263.3 512 256 512s-16.6-3.2-27.8-13.8c-11.3-10.8-23-27.9-33.5-51.5zM135.3 352c10 63.9 29.8 117.4 55.3 151.6C112.2 482.9 48.6 426.1 18.6 352H135.3zm358.1 0c-30 74.1-93.6 130.9-171.9 151.6c25.5-34.2 45.2-87.7 55.3-151.6H493.4z"></path></svg></i>
        <span class="label">Continent</span>
        <span class="value">${data[0].region}</span>
      </div>
      
      <div class="dashboard-country-detail">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-phone" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="phone" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M164.9 24.6c-7.7-18.6-28-28.5-47.4-23.2l-88 24C12.1 30.2 0 46 0 64C0 311.4 200.6 512 448 512c18 0 33.8-12.1 38.6-29.5l24-88c5.3-19.4-4.6-39.7-23.2-47.4l-96-40c-16.3-6.8-35.2-2.1-46.3 11.6L304.7 368C234.3 334.7 177.3 277.7 144 207.3L193.3 167c13.7-11.2 18.4-30 11.6-46.3l-40-96z"></path></svg></i>
        <span class="label">Calling Code</span>
        <span class="value">${data[0].idd.root + data[0].idd.suffixes[0]}</span>
      </div>
      
      <div class="dashboard-country-detail">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-car" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="car" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M135.2 117.4L109.1 192H402.9l-26.1-74.6C372.3 104.6 360.2 96 346.6 96H165.4c-13.6 0-25.7 8.6-30.2 21.4zM39.6 196.8L74.8 96.3C88.3 57.8 124.6 32 165.4 32H346.6c40.8 0 77.1 25.8 90.6 64.3l35.2 100.5c23.2 9.6 39.6 32.5 39.6 59.2V400v48c0 17.7-14.3 32-32 32H448c-17.7 0-32-14.3-32-32V400H96v48c0 17.7-14.3 32-32 32H32c-17.7 0-32-14.3-32-32V400 256c0-26.7 16.4-49.6 39.6-59.2zM128 288a32 32 0 1 0 -64 0 32 32 0 1 0 64 0zm288 32a32 32 0 1 0 0-64 32 32 0 1 0 0 64z"></path></svg></i>
        <span class="label">Driving Side</span>
        <span class="value">${data[0].car.side}</span>
      </div>
      
      <div class="dashboard-country-detail">
        <i data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar-week" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="calendar-week" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M128 0c17.7 0 32 14.3 32 32V64H288V32c0-17.7 14.3-32 32-32s32 14.3 32 32V64h48c26.5 0 48 21.5 48 48v48H0V112C0 85.5 21.5 64 48 64H96V32c0-17.7 14.3-32 32-32zM0 192H448V464c0 26.5-21.5 48-48 48H48c-26.5 0-48-21.5-48-48V192zm80 64c-8.8 0-16 7.2-16 16v64c0 8.8 7.2 16 16 16H368c8.8 0 16-7.2 16-16V272c0-8.8-7.2-16-16-16H80z"></path></svg></i>
        <span class="label">Week Starts</span>
        <span class="value">${data[0].startOfWeek}</span>
      </div>
    </div>
        <div class="dashboard-country-extras">
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-coins"></i> Currency</h4>
                  <div class="extra-tags">
<span class="extra-tag">
  ${currencyName} , (${data[0].cioc} + ${currencySymbol})
</span>
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-language"></i> Languages</h4>
                  <div class="extra-tags">
                    <span class="extra-tag">${language}</span>
                  </div>
                </div>
                <div class="dashboard-country-extra">
                  <h4><i class="fa-solid fa-map-location-dot"></i> Neighbors</h4>
                  <div class="extra-tags">
                    <span class="extra-tag border-tag">${data[0].borders[0]}</span>
                    <span class="extra-tag border-tag">${data[0].borders[1]}</span>
                    <span class="extra-tag border-tag" 
                        style="display: ${data[0].borders[2] ? "inline-block" : "none"};">
                    ${data[0].borders[2] ? data[0].borders[2] : ""}
                    </span>
                    <span class="extra-tag border-tag" style="display:${data[0].borders[3] ? "inline-block" : "none"};>${data[0].borders[3]}?${data[0].borders[3]}:""</span>
                  </div>
                </div>
              </div>
       <div class="dashboard-country-actions">
                <a href="${maps}" target="_blank" class="btn-map-link">
                  <i class="fa-solid fa-map"></i> View on Google Maps
                </a>
              </div>
  `;
}

function displayTime() {
  //   if (!dataInfo) return; // لو مفيش دولة مختارة
  let timezone = dataInfo[0].timezones[0];
  let parseZone = parseInt(timezone.replace("UTC", ""));

  const countryTime = getCountryTime(parseZone);

  const timeString = countryTime.toLocaleTimeString("en-US", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: true,
  });

  const localTime = document.getElementById("country-local-time");
  if (localTime) localTime.innerHTML = timeString;
}

function displayCitySelection(capitalCity) {
  const selectedText = document.querySelector(".selected-text");
  const selectOption = document.querySelector(".simple-select-option");
  selectedText.innerHTML = `${capitalCity} (Capital)`;
  selectOption.innerHTML = `${capitalCity} (Capital)`;
  selectOption.classList.remove("no-results");
  selectedText.classList.remove("placeholder");
}
customSelectSearch.addEventListener("input", function () {
  let searchInput = customSelectSearch.value;
  let searchedArray = data.filter(function (items) {
    if (items.name.toLowerCase().includes(searchInput)) {
      return items.name;
    }
  });
  displayAvailableCountry(searchedArray);
});

function getCountryTime(offset) {
  const now = new Date();
  const utc = now.getTime() + now.getTimezoneOffset() * 60000;
  return new Date(utc + offset * 3600000);
}

for (const element of simpleSelectOption) {
  element.addEventListener("click", function () {
    element.addEventListener("click", function () {
      for (const item of simpleSelectOption) {
        item.classList.remove("selected");
      }

      element.classList.add("selected");
    });

    const selectText = document.querySelector(
      "#global-year-simple .selected-text",
    );
    const yearName = element.getAttribute("data-value");
    selectText.innerHTML = yearName;
  });
}
// DashBoard///
// Clock ///

(function updateClock() {
  const currentData = document.getElementById("current-datetime");
  const now = new Date();
  const currentDay = days[now.getDay()];

  const currentMonth = months[now.getMonth()];
  const currentDayNo = now.getDate();

  let currentHour = now.getHours() % 12;
  const currentMin = now.getMinutes().toString().padStart(2, "0");
  const ampm = currentHour >= 12 ? "PM" : "AM";
  const paddedHour = currentHour.toString().padStart(2, "0"); // pad hours if needed
  currentData.innerHTML = `${currentDay}, ${currentMonth} ${currentDayNo}, ${paddedHour}:${currentMin} ${ampm}`;
})();
// Clock

// Start Hoilday //
let dataHoli;
async function fetchHoliday(countryCode) {
  showLoad();
  let response = await fetch(
    `https://date.nager.at/api/v3/PublicHolidays/2026/${countryCode}`,
  );
  console.log(response);
  if (response.ok) {
    let dataHoli = await response.json();
    displayHoliday(dataHoli);
    hideLoad();
  }
}

function displayHoliday(data) {
  let cartona = "";
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  const holidaysContent = document.getElementById("holidays-content");
  for (const item of data) {
    const date = new Date(item.date);
    const holiMonth = months[date.getMonth()];
    const currentDayNo = date.getDate();

    cartona += `
    <div class="holiday-card">
                <div class="holiday-card-header">
                  <div class="holiday-date-box">
                    <span class="day">${currentDayNo}</span><span class="month">${holiMonth}</span>
                  </div>
                  <button class="holiday-action-btn">
                    <i data-fa-i2svg="">
                    <svg class="svg-inline--fa fa-heart" aria-hidden="true" focusable="false" data-prefix="far" data-icon="heart" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8v-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5v3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20c0 0-.1-.1-.1-.1c0 0 0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5v3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2v-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path></svg></i>
                  </button>
                </div>
                <h3>${item.name}</h3>
                <p class="holiday-name">${item.localName}</p>
                <div class="holiday-card-footer">
                  <span class="holiday-day-badge"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="far" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M152 24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H64C28.7 64 0 92.7 0 128v16 48V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V192 144 128c0-35.3-28.7-64-64-64H344V24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H152V24zM48 192H400V448c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192z"></path></svg></i> Thursday</span>
                  <span class="holiday-type-badge">${item.types[0]}</span>
                </div>
              </div>
    `;
  }
  holidaysContent.innerHTML = cartona;
  let holidayActionBtn = document.querySelectorAll(".holiday-action-btn");
  const plansContent = document.getElementById("plans-content");
  for (let index = 0; index < holidayActionBtn.length; index++) {
    holidayActionBtn[index].addEventListener("click", function () {
      let savedHolidays = JSON.parse(localStorage.getItem("planContent")) || [];

      const currentHoliday = data[index];

      const isDuplicate = savedHolidays.some(
        (item) =>
          item.name === currentHoliday.name &&
          item.date === currentHoliday.date,
      );

      if (isDuplicate) {
        Swal.fire({
          toast: true,
          position: "bottom-end",
          icon: "info",
          title: "Already saved",
          showConfirmButton: false,
          timer: 2000,
        });
        return;
      }
      holidayActionBtn[index].style.cssText =
        "background-color: red; color:white;";

      savedHolidays.push(currentHoliday);
      localStorage.setItem("planContent", JSON.stringify(savedHolidays));

      displaySavedHoliday();

      Swal.fire({
        toast: true,
        position: "bottom-end",
        icon: "success",
        title: "Saved to My Plans!",
        showConfirmButton: false,
        timer: 3000,
      });
    });
  }
}

// End Hoilday ///
// Start LongWeekend
async function fetchWeekend(countryCode) {
  showLoad();
  let response = await fetch(
    `https://date.nager.at/api/v3/LongWeekend/2026/${countryCode}`,
  );
  console.log(response);
  if (response.ok) {
    let data = await response.json();
    console.log(data);
    displayWeekend(data);
    hideLoad();
  }
}
function displayWeekend(data) {
  let cartona = ``;
  const lwContent = document.getElementById("lw-content");

  for (const item of data) {
    const date = new Date(item.startDate);
    const endData = new Date(item.endDate);

    const holiMonth = months[date.getMonth()];
    const currentDayNo = date.getDate();

    const currentYearNo = endData.getFullYear();
    cartona += `
      <div class="lw-card">
                <div class="lw-card-header">
                  <span class="lw-badge"
                    ><i class="fa-solid fa-calendar-days"></i> ${item.dayCount} Days</span
                  >
                  <button class="holiday-action-btn">
                    <i class="fa-regular fa-heart"></i>
                  </button>
                </div>
                <h3>Long Weekend #1</h3>
                <div class="lw-dates">
                  <i class="fa-regular fa-calendar"></i> ${holiMonth + " " + currentDayNo}  - ${holiMonth + " " + currentDayNo} , ${currentYearNo}
                </div>
                <div class="lw-info-box success" style="display: ${item.needBridgeDay ? "inline-block" : "none"};">
                  <i class="fa-solid fa-check-circle"></i> No extra days off
                  needed!
                </div>
              <div class="lw-info-box warning" style="display: ${item.needBridgeDay ? "none" : "inline-block"};">
                  <i class="fa-solid fa-info-circle"></i> Requires taking a
                  bridge day off
                </div>
                <div class="lw-days-visual">
                  <div class="lw-day">
                    <span class="name">Thu</span><span class="num">1</span>
                  </div>
                  <div class="lw-day weekend">
                    <span class="name">Fri</span><span class="num">2</span>
                  </div>
                  <div class="lw-day weekend">
                    <span class="name">Sat</span><span class="num">3</span>
                  </div>
                  <div class="lw-day weekend">
                    <span class="name">Sun</span><span class="num">4</span>
                  </div>
                </div>
              </div>
    `;
  }
  lwContent.innerHTML = cartona;

  const longBtn = document.querySelectorAll(".lw-card .holiday-action-btn");

  for (let index = 0; index < longBtn.length; index++) {
    longBtn[index].addEventListener("click", function () {
      let savedLong = JSON.parse(localStorage.getItem("LongData")) || [];

      const currentLong = data[index];

      const isDuplicate = savedLong.some(
        (item) =>
          item.dayCount === currentLong.dayCount &&
          item.startDate === currentLong.startDate,
      );

      if (isDuplicate) {
        Swal.fire({
          toast: true,
          position: "bottom-end",
          icon: "info",
          title: "Already saved",
          showConfirmButton: false,
          timer: 2000,
        });
        return;
      }

      longBtn[index].style.cssText = "background-color: red; color:white;";

      savedLong.push(currentLong);
      localStorage.setItem("LongData", JSON.stringify(savedLong));

      displaySavedLongWeekends();

      Swal.fire({
        toast: true,
        position: "bottom-end",
        icon: "success",
        title: "Saved to My Plans!",
        showConfirmButton: false,
        timer: 3000,
      });
    });
  }
}

// End LongWeekend
// Start events
async function fetchEvents(capitalCity, countryCode) {
  showLoad();
  let response = await fetch(
    `https://app.ticketmaster.com/discovery/v2/events.json?apikey=PesVheQcuJGoLBjbyLIHnPH96RC4cJ8r&city=${capitalCity}&countryCode=${countryCode}&size=5`,
  );
  console.log(response);
  if (response.ok) {
    let data = await response.json();
    let dataSelected =
      data._embedded && data._embedded.events ? data._embedded.events : [];
    console.log(dataSelected);
    displayEvent(dataSelected);
    hideLoad();
  }
}
function displayEvent(data) {
  let counter = 0;
  for (const item of data) {
    const now = new Date(item.dates.start.localDate);
    console.log(now);

    const eventYear = now.getFullYear();
    const eventDay = now.getDate();
    const eventMonth = months[now.getMonth()];
    let classificationNames = item.classifications.map((object) =>
      [
        object.segment,
        object.genre,
        object.subGenre,
        object.type,
        object.subType,
      ]
        .filter(Boolean)
        .map((field) => field.name),
    );

    eventsContent.innerHTML += `
    <div class="event-card">
                <div class="event-card-image">
                  <img src="${item.images[0].url}" alt="Jazz Night">
                  <span class="event-card-category">${classificationNames[0][counter++]}</span>
                  <button class="event-card-save">
                    <i data-fa-i2svg="">
                    <svg class="svg-inline--fa fa-heart" aria-hidden="true" focusable="false" data-prefix="far" data-icon="heart" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8v-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5v3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20c0 0-.1-.1-.1-.1c0 0 0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5v3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2v-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path></svg></i>
                  </button>
                </div>
                <div class="event-card-body">
                  <h3>${item.name}</h3>
                  <div class="event-card-info">
                    <div>
                      <i data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="far" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M152 24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H64C28.7 64 0 92.7 0 128v16 48V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V192 144 128c0-35.3-28.7-64-64-64H344V24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H152V24zM48 192H400V448c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192z"></path></svg></i>${eventMonth} ${eventDay}, ${eventYear} at
                      ${item.dates.start.localTime}
                    </div>
                    <div>
                      <i data-fa-i2svg=""><svg class="svg-inline--fa fa-location-dot" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="location-dot" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path></svg></i>
                      ${item._embedded.venues[0].name} , ${item._embedded.venues[0].city.name}
                    </div>
                  </div>
                  <div class="event-card-footer">
                    <button class="btn-event">
                      <i data-fa-i2svg=""><svg class="svg-inline--fa fa-heart" aria-hidden="true" focusable="false" data-prefix="far" data-icon="heart" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M225.8 468.2l-2.5-2.3L48.1 303.2C17.4 274.7 0 234.7 0 192.8v-3.3c0-70.4 50-130.8 119.2-144C158.6 37.9 198.9 47 231 69.6c9 6.4 17.4 13.8 25 22.3c4.2-4.8 8.7-9.2 13.5-13.3c3.7-3.2 7.5-6.2 11.5-9c0 0 0 0 0 0C313.1 47 353.4 37.9 392.8 45.4C462 58.6 512 119.1 512 189.5v3.3c0 41.9-17.4 81.9-48.1 110.4L288.7 465.9l-2.5 2.3c-8.2 7.6-19 11.9-30.2 11.9s-22-4.2-30.2-11.9zM239.1 145c-.4-.3-.7-.7-1-1.1l-17.8-20c0 0-.1-.1-.1-.1c0 0 0 0 0 0c-23.1-25.9-58-37.7-92-31.2C81.6 101.5 48 142.1 48 189.5v3.3c0 28.5 11.9 55.8 32.8 75.2L256 430.7 431.2 268c20.9-19.4 32.8-46.7 32.8-75.2v-3.3c0-47.3-33.6-88-80.1-96.9c-34-6.5-69 5.4-92 31.2c0 0 0 0-.1 .1s0 0-.1 .1l-17.8 20c-.3 .4-.7 .7-1 1.1c-4.5 4.5-10.6 7-16.9 7s-12.4-2.5-16.9-7z"></path></svg></i> Save
                    </button>
                    <a href="${item.url}" target="_blank" class="btn-buy-ticket"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-ticket" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="ticket" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M64 64C28.7 64 0 92.7 0 128v64c0 8.8 7.4 15.7 15.7 18.6C34.5 217.1 48 235 48 256s-13.5 38.9-32.3 45.4C7.4 304.3 0 311.2 0 320v64c0 35.3 28.7 64 64 64H512c35.3 0 64-28.7 64-64V320c0-8.8-7.4-15.7-15.7-18.6C541.5 294.9 528 277 528 256s13.5-38.9 32.3-45.4c8.3-2.9 15.7-9.8 15.7-18.6V128c0-35.3-28.7-64-64-64H64zm64 112l0 160c0 8.8 7.2 16 16 16H432c8.8 0 16-7.2 16-16V176c0-8.8-7.2-16-16-16H144c-8.8 0-16 7.2-16 16zM96 160c0-17.7 14.3-32 32-32H448c17.7 0 32 14.3 32 32V352c0 17.7-14.3 32-32 32H128c-17.7 0-32-14.3-32-32V160z"></path></svg></i> Buy Tickets</a>
                  </div>
                </div>
              </div>`;
  }
  // document.getElementById("empty-state").classList.remove("hidden")
  const eventCardSave = document.querySelectorAll("button.event-card-save");

  for (let index = 0; index < eventCardSave.length; index++) {
    eventCardSave[index].addEventListener("click", function () {
      let savedEvents = JSON.parse(localStorage.getItem("eventData")) || [];

      const currentEvent = data[index];

      const isDuplicate = savedEvents.some(
        (item) =>
          item.name === currentEvent.name && item.date === currentEvent.date,
      );

      if (isDuplicate) {
        Swal.fire({
          toast: true,
          position: "bottom-end",
          icon: "info",
          title: "Already saved",
          showConfirmButton: false,
          timer: 2000,
        });
        return;
      }

      eventCardSave[index].style.cssText =
        "background-color: red; color:white;";

      savedEvents.push(currentEvent);
      localStorage.setItem("eventData", JSON.stringify(savedEvents));

      displaySavedEvent();

      Swal.fire({
        toast: true,
        position: "bottom-end",
        icon: "success",
        title: "Saved to My Plans!",
        showConfirmButton: false,
        timer: 3000,
      });
    });
  }
}

// End events
// Start Weather
async function fetchWeather(latitude, longitude, timezone) {
  showLoad();
  let response = await fetch(
    `https://api.open-meteo.com/v1/forecast?latitude=${latitude}8&longitude=${longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,weather_code,wind_speed_10m,wind_direction_10m,uv_index&hourly=temperature_2m,weather_code,precipitation_probability&daily=weather_code,temperature_2m_max,temperature_2m_min,apparent_temperature_max,apparent_temperature_min,sunrise,sunset,uv_index_max,precipitation_sum,precipitation_probability_max,wind_speed_10m_max,wind_direction_10m_dominant&timezone=${timezone}`,
  );
  console.log(response);
  if (response.ok) {
    let data = await response.json();
    console.log(data);
    console.log(data.timezone);
    console.log(data.current.time);
    console.log(data.daily.sunrise[0]);
    displayWeather(data);
    hideLoad();
  }
}
function displayWeather(data) {
  const weatherContent = document.getElementById("weather-content");
  const time = new Date(data.current.time);
  const weatherDay = days[time.getDay()];
  const weatherMonth = months[time.getMonth()];
  const dayNo = time.getDay();
  const year = time.getFullYear();
  const hourlyTempElements = document.querySelectorAll(".hourly-temp");
  const hourlydaily = document.querySelectorAll(".temp-max");
  const hourlydailyMin = document.querySelectorAll(".temp-min");
  const hourlyTemps = data.hourly.temperature_2m;
  const hourlydailyTemp = data.daily.temperature_2m_max;
  const hourlydailyTempMin = data.daily.temperature_2m_min;

  for (let i = 0; i < hourlyTempElements.length; i++) {
    hourlyTempElements[i].textContent = `${Math.round(hourlyTemps[i])}°`;
  }
  for (let i = 0; i < hourlydaily.length; i++) {
    hourlydaily[i].textContent = `${Math.round(hourlydailyTemp[i])}°`;
  }
  for (let i = 0; i < hourlydailyMin.length; i++) {
    hourlydailyMin[i].textContent = `${Math.round(hourlydailyTempMin[i])}°`;
  }
  if (data.current.temperature_2m < 10) {
  }
  weatherContent.innerHTML = `
        <div class="weather-hero-card weather-sunny">
                <div class="weather-location">
                  <i class="fa-solid fa-location-dot"></i>
                  <span>${data.timezone}</span>
                  <span class="weather-time">${weatherDay} ${weatherMonth} ${dayNo}, ${year}</span>
                </div>
                <div class="weather-hero-main">
                  <div class="weather-hero-left">
                    <div class="weather-hero-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                    <div class="weather-hero-temp">
                      <span class="temp-value">${data.current.temperature_2m}</span>
                      <span class="temp-unit">°C</span>
                    </div>
                  </div>
                  <div class="weather-hero-right">
                    <div class="weather-condition"> ${data.current.temperature_2m < 10 ? "Cold Weather" : "Warm Weather"}</div>
                    <div class="weather-feels">Feels like ${data.current.temperature_2m}°C</div>
                    <div class="weather-high-low">
                      <span class="high"
                        ><i class="fa-solid fa-arrow-up"></i> ${Math.round(data.latitude)}°</span
                      >
                      
                      <span class="low"
                        ><i class="fa-solid fa-arrow-down"></i> ${Math.round(data.longitude)}°</span
                      >
                    </div>
                  </div>
                </div>
              </div>

              <!-- Weather Details Grid -->
              <div class="weather-details-grid">
                <div class="weather-detail-card">
                  <div class="detail-icon humidity">
                    <i class="fa-solid fa-droplet"></i>
                  </div>
                  <div class="detail-info">
                    <span class="detail-label">Humidity</span>
                    <span class="detail-value">${data.current.relative_humidity_2m}%</span>
                  </div>
                </div>
                <div class="weather-detail-card">
                  <div class="detail-icon wind">
                    <i class="fa-solid fa-wind"></i>
                  </div>
                  <div class="detail-info">
                    <span class="detail-label">Wind</span>
                    <span class="detail-value">${data.current.wind_speed_10m} km/h</span>
                  </div>
                </div>
                <div class="weather-detail-card">
                  <div class="detail-icon uv">
                    <i class="fa-solid fa-sun"></i>
                  </div>
                  <div class="detail-info">
                    <span class="detail-label">UV Index</span>
                    <span class="detail-value">${data.current.uv_index}</span>
                  </div>
                </div>
                <div class="weather-detail-card">
                  <div class="detail-icon precip">
                    <i class="fa-solid fa-cloud-rain"></i>
                  </div>
                  <div class="detail-info">
                    <span class="detail-label">Precipitation</span>
                    <span class="detail-value">${data.elevation}%</span>
                  </div>
                </div>
              </div>

              <!-- Hourly Forecast -->
              <div class="weather-section">
                <h3 class="weather-section-title">
                  <i class="fa-solid fa-clock"></i> Hourly Forecast
                </h3>
                <div class="hourly-scroll">
                  <div class="hourly-item now">
                    <span class="hourly-time">Now</span>
                    <div class="hourly-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                    <span class="hourly-temp">22°</span>
                  </div>
                  <div class="hourly-item">
                    <span class="hourly-time">10 AM</span>
                    <div class="hourly-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                    <span class="hourly-temp">23°</span>
                  </div>
                  <div class="hourly-item">
                    <span class="hourly-time">11 AM</span>
                    <div class="hourly-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                    <span class="hourly-temp">24°</span>
                  </div>
                  <div class="hourly-item">
                    <span class="hourly-time">12 PM</span>
                    <div class="hourly-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                    <span class="hourly-temp">25°</span>
                  </div>
                  <div class="hourly-item">
                    <span class="hourly-time">1 PM</span>
                    <div class="hourly-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                    <span class="hourly-temp">25°</span>
                  </div>
                  <div class="hourly-item">
                    <span class="hourly-time">2 PM</span>
                    <div class="hourly-icon">
                      <i class="fa-solid fa-cloud-sun"></i>
                    </div>
                    <span class="hourly-temp">24°</span>
                  </div>
                  <div class="hourly-item">
                    <span class="hourly-time">3 PM</span>
                    <div class="hourly-icon">
                      <i class="fa-solid fa-cloud-sun"></i>
                    </div>
                    <span class="hourly-temp">23°</span>
                  </div>
                  <div class="hourly-item">
                    <span class="hourly-time">4 PM</span>
                    <div class="hourly-icon">
                      <i class="fa-solid fa-cloud"></i>
                    </div>
                    <span class="hourly-temp">21°</span>
                  </div>
                </div>
              </div>

              <!-- 7-Day Forecast -->
              <div class="weather-section">
                <h3 class="weather-section-title">
                  <i class="fa-solid fa-calendar-week"></i> 7-Day Forecast
                </h3>
                <div class="forecast-list">
                  <div class="forecast-day today">
                    <div class="forecast-day-name">
                      <span class="day-label">Today</span
                      ><span class="day-date">25 Jan</span>
                    </div>
                    <div class="forecast-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                    <div class="forecast-temps">
                      <span class="temp-max">25°</span
                      ><span class="temp-min">12°</span>
                    </div>
                    <div class="forecast-precip"></div>
                  </div>
                  <div class="forecast-day">
                    <div class="forecast-day-name">
                      <span class="day-label">Sun</span
                      ><span class="day-date">26 Jan</span>
                    </div>
                    <div class="forecast-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                    <div class="forecast-temps">
                      <span class="temp-max">24°</span
                      ><span class="temp-min">11°</span>
                    </div>
                    <div class="forecast-precip"></div>
                  </div>
                  <div class="forecast-day">
                    <div class="forecast-day-name">
                      <span class="day-label">Mon</span
                      ><span class="day-date">27 Jan</span>
                    </div>
                    <div class="forecast-icon">
                      <i class="fa-solid fa-cloud-sun"></i>
                    </div>
                    <div class="forecast-temps">
                      <span class="temp-max">23°</span
                      ><span class="temp-min">12°</span>
                    </div>
                    <div class="forecast-precip">
                      <i class="fa-solid fa-droplet"></i><span>10%</span>
                    </div>
                  </div>
                  <div class="forecast-day">
                    <div class="forecast-day-name">
                      <span class="day-label">Tue</span
                      ><span class="day-date">28 Jan</span>
                    </div>
                    <div class="forecast-icon">
                      <i class="fa-solid fa-cloud"></i>
                    </div>
                    <div class="forecast-temps">
                      <span class="temp-max">21°</span
                      ><span class="temp-min">10°</span>
                    </div>
                    <div class="forecast-precip">
                      <i class="fa-solid fa-droplet"></i><span>20%</span>
                    </div>
                  </div>
                  <div class="forecast-day">
                    <div class="forecast-day-name">
                      <span class="day-label">Wed</span
                      ><span class="day-date">29 Jan</span>
                    </div>
                    <div class="forecast-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                    <div class="forecast-temps">
                      <span class="temp-max">22°</span
                      ><span class="temp-min">11°</span>
                    </div>
                    <div class="forecast-precip"></div>
                  </div>
                  <div class="forecast-day">
                    <div class="forecast-day-name">
                      <span class="day-label">Thu</span
                      ><span class="day-date">30 Jan</span>
                    </div>
                    <div class="forecast-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                    <div class="forecast-temps">
                      <span class="temp-max">24°</span
                      ><span class="temp-min">12°</span>
                    </div>
                    <div class="forecast-precip"></div>
                  </div>
                  <div class="forecast-day">
                    <div class="forecast-day-name">
                      <span class="day-label">Fri</span
                      ><span class="day-date">31 Jan</span>
                    </div>
                    <div class="forecast-icon">
                      <i class="fa-solid fa-sun"></i>
                    </div>
                    <div class="forecast-temps">
                      <span class="temp-max">25°</span
                      ><span class="temp-min">13°</span>
                    </div>
                    <div class="forecast-precip"></div>
                  </div>
                </div>
              </div>`;
}
let day;
let year;
async function fetchCountry(cityName) {
  let response = await fetch(
    `https://geocoding-api.open-meteo.com/v1/search?name=${cityName}`,
  );
  console.log(response);
  if (response.ok) {
    let data = await response.json();
    let dataLatitude = data.results[0].latitude;
    let dataLongitude = data.results[0].longitude;
    let dataTimezone = data.results[0].timezone;
    fetchWeather(dataLatitude, dataLongitude, dataTimezone);
    const now = new Date();
    day = now.getDate();
    const month = now.getMonth() + 1;
    year = now.getFullYear();
    let fullDate = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    fetchSun(dataLatitude, dataLongitude, fullDate);
  }
}
// End Weather
// start sunrise
async function fetchSun(dataLatitude, dataLongitude, fullDate) {
  let response = await fetch(
    `https://api.sunrise-sunset.org/json?lat=${dataLatitude}&lng=${dataLongitude}&date=${fullDate}&formatted=0`,
  );
  if (response.ok) {
    let data = await response.json();
    console.log(data);
    displaySun(data);
  }
}
function getTimesFromObject(obj) {
  const result = {};
  for (const key in obj) {
    if (typeof obj[key] === "string" && obj[key].includes("T")) {
      const date = new Date(obj[key]);
      result[key] = date.toTimeString().slice(0, 5);
    }
  }
  return result;
}
function secondsToHoursMinutes(seconds) {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  return { hours, minutes };
}
function displaySun(data) {
  const sunTimesContent = document.getElementById("sun-times-content");
  const sunTimes = getTimesFromObject(data.results);
  const dayLengthSeconds = data.results.day_length;

  const daylight = secondsToHoursMinutes(dayLengthSeconds);
  sunTimesContent.innerHTML = `
  <div class="sun-main-card">
      <div class="sun-main-header">
        <div class="sun-location">
          <h2><i data-fa-i2svg="">
          <svg class="svg-inline--fa fa-location-dot" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="location-dot" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path></svg></i> ${capitalCity}</h2>
          <p>Sun times for your selected location</p>
        </div>
        <div class="sun-date-display">
          <div class="date">January ${day}, ${year}</div>
          <div class="day">Wednesday</div>
        </div>
      </div>
      
      <div class="sun-times-grid">
        <div class="sun-time-card dawn">
          <div class="icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-moon" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="moon" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M223.5 32C100 32 0 132.3 0 256S100 480 223.5 480c60.6 0 115.5-24.2 155.8-63.4c5-4.9 6.3-12.5 3.1-18.7s-10.1-9.7-17-8.5c-9.8 1.7-19.8 2.6-30.1 2.6c-96.9 0-175.5-78.8-175.5-176c0-65.8 36-123.1 89.3-153.3c6.1-3.5 9.2-10.5 7.7-17.3s-7.3-11.9-14.3-12.5c-6.3-.5-12.6-.8-19-.8z"></path></svg></i></div>
          <div class="label">Dawn</div>
          <div class="time">${sunTimes.nautical_twilight_begin} AM</div>
          <div class="sub-label">Civil Twilight</div>
        </div>
        
        <div class="sun-time-card sunrise">
          <div class="icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-sun" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sun" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 498.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13.1c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z"></path></svg></i></div>
          <div class="label">Sunrise</div>
          <div class="time">${sunTimes.sunrise} AM</div>
          <div class="sub-label">Golden Hour Start</div>
        </div>
        
        <div class="sun-time-card noon">
          <div class="icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-sun" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sun" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 498.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13.1c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z"></path></svg></i></div>
          <div class="label">Solar Noon</div>
          <div class="time">${sunTimes.solar_noon} PM</div>
          <div class="sub-label">Sun at Highest</div>
        </div>
        
        <div class="sun-time-card sunset">
          <div class="icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-sun" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="sun" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 512 512" data-fa-i2svg=""><path fill="currentColor" d="M361.5 1.2c5 2.1 8.6 6.6 9.6 11.9L391 121l107.9 19.8c5.3 1 9.8 4.6 11.9 9.6s1.5 10.7-1.6 15.2L446.9 256l62.3 90.3c3.1 4.5 3.7 10.2 1.6 15.2s-6.6 8.6-11.9 9.6L391 391 371.1 498.9c-1 5.3-4.6 9.8-9.6 11.9s-10.7 1.5-15.2-1.6L256 446.9l-90.3 62.3c-4.5 3.1-10.2 3.7-15.2 1.6s-8.6-6.6-9.6-11.9L121 391 13.1 371.1c-5.3-1-9.8-4.6-11.9-9.6s-1.5-10.7 1.6-15.2L65.1 256 2.8 165.7c-3.1-4.5-3.7-10.2-1.6-15.2s6.6-8.6 11.9-9.6L121 121 140.9 13.1c1-5.3 4.6-9.8 9.6-11.9s10.7-1.5 15.2 1.6L256 65.1 346.3 2.8c4.5-3.1 10.2-3.7 15.2-1.6zM160 256a96 96 0 1 1 192 0 96 96 0 1 1 -192 0zm224 0a128 128 0 1 0 -256 0 128 128 0 1 0 256 0z"></path></svg></i></div>
          <div class="label">Sunset</div>
          <div class="time">${sunTimes.sunset} PM</div>
          <div class="sub-label">Golden Hour End</div>
        </div>
        
        <div class="sun-time-card dusk">
          <div class="icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-moon" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="moon" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M223.5 32C100 32 0 132.3 0 256S100 480 223.5 480c60.6 0 115.5-24.2 155.8-63.4c5-4.9 6.3-12.5 3.1-18.7s-10.1-9.7-17-8.5c-9.8 1.7-19.8 2.6-30.1 2.6c-96.9 0-175.5-78.8-175.5-176c0-65.8 36-123.1 89.3-153.3c6.1-3.5 9.2-10.5 7.7-17.3s-7.3-11.9-14.3-12.5c-6.3-.5-12.6-.8-19-.8z"></path></svg></i></div>
          <div class="label">Dusk</div>
          <div class="time">${sunTimes.civil_twilight_begin} PM</div>
          <div class="sub-label">Civil Twilight</div>
        </div>
        
        <div class="sun-time-card daylight">
          <div class="icon"><i data-fa-i2svg=""><svg class="svg-inline--fa fa-hourglass-half" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="hourglass-half" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M32 0C14.3 0 0 14.3 0 32S14.3 64 32 64V75c0 42.4 16.9 83.1 46.9 113.1L146.7 256 78.9 323.9C48.9 353.9 32 394.6 32 437v11c-17.7 0-32 14.3-32 32s14.3 32 32 32H64 320h32c17.7 0 32-14.3 32-32s-14.3-32-32-32V437c0-42.4-16.9-83.1-46.9-113.1L237.3 256l67.9-67.9c30-30 46.9-70.7 46.9-113.1V64c17.7 0 32-14.3 32-32s-14.3-32-32-32H320 64 32zM96 75V64H288V75c0 19-5.6 37.4-16 53H112c-10.3-15.6-16-34-16-53zm16 309c3.5-5.3 7.6-10.3 12.1-14.9L192 301.3l67.9 67.9c4.6 4.6 8.6 9.6 12.1 14.9H112z"></path></svg></i></div>
          <div class="label">Day Length</div>
          <div class="time">9h 59m</div>
          <div class="sub-label">Total Daylight</div>
        </div>
      </div>
    </div>
    <div class="day-length-card">
                <h3>
                  <i data-fa-i2svg=""><svg class="svg-inline--fa fa-chart-pie" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="chart-pie" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 576 512" data-fa-i2svg=""><path fill="currentColor" d="M304 240V16.6c0-9 7-16.6 16-16.6C443.7 0 544 100.3 544 224c0 9-7.6 16-16.6 16H304zM32 272C32 150.7 122.1 50.3 239 34.3c9.2-1.3 17 6.1 17 15.4V288L412.5 444.5c6.7 6.7 6.2 17.7-1.5 23.1C371.8 495.6 323.8 512 272 512C139.5 512 32 404.6 32 272zm526.4 16c9.3 0 16.6 7.8 15.4 17c-7.7 55.9-34.6 105.6-73.9 142.3c-6 5.6-15.4 5.2-21.2-.7L320 288H558.4z"></path></svg></i> Daylight Distribution
                </h3>
                <div class="day-progress">
                  <div class="day-progress-bar">
                    <div class="day-progress-fill" style="width: ${dayLengthSeconds / 1000}%"></div>
                  </div>
                </div>
                <div class="day-length-stats">
                  <div class="day-stat">
                    <div class="value">${daylight.hours}h ${daylight.minutes}m</div>
                    <div class="label">Daylight</div>
                  </div>
                  <div class="day-stat">
                    <div class="value">${dayLengthSeconds / 1000}%</div>
                    <div class="label">of 24 Hours</div>
                  </div>
                  <div class="day-stat">
                    <div class="value">${daylight.hours}h ${daylight.minutes}m</div>
                    <div class="label">Darkness</div>
                  </div>
                </div>
              </div>`;
}
// end sunrise

// Plan saved
function displaySavedHoliday() {
  savedHoliData = JSON.parse(localStorage.getItem("planContent"));
  const plansContent = document.getElementById("plans-content");
  let planData = "";

  filterHolidayCount.innerHTML = savedHoliData.length;

  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];
  for (const item of savedHoliData) {
    const date = new Date(item.date);
    const holiMonth = months[date.getMonth()];
    const day = date.getDate();
    const year = date.getFullYear();

    planData += `
      <div class="plan-card">
        <span class="plan-card-type holiday">Holiday</span>

        <div class="plan-card-content">
          <h4>${item.name}</h4>

          <div class="plan-card-details">
            <div>
              ${holiMonth} ${day}, ${year}
            </div>
            <div>
              ${item.localName}
            </div>
          </div>

          <div class="plan-card-actions">
            <button class="btn-plan-remove">
              Remove
            </button>
          </div>
        </div>
      </div>
    `;
  }
  // plansContent.innerHTML=""
  plansContent.innerHTML += planData;
  attachRemoveListeners();
}
function displaySavedLongWeekends() {
  savedData = JSON.parse(localStorage.getItem("LongData"));

  filterLwCount.innerHTML = savedData.length;
  savedAll.innerHTML = savedData.length;
  statSaved.innerHTML = savedData.length;
  let weekData = "";
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  for (let i = 0; i < savedData.length; i++) {
    const item = savedData[i];

    const startDate = new Date(item.startDate);
    const endDate = new Date(item.endDate);

    const startMonth = months[startDate.getMonth()];
    const startDay = startDate.getDate();
    const endDay = endDate.getDate();
    const year = endDate.getFullYear();

    weekData += `
      <div class="plan-card">
        <span class="plan-card-type longweekend">Long Weekend</span>

        <div class="plan-card-content">
          <h4>${item.dayCount} Day Long Weekend</h4>

          <div class="plan-card-details">
            <div>
              <i class="fa-regular fa-calendar"></i>
              ${startMonth} ${startDay} , ${year}- ${startMonth} ${endDay}, ${year}
            </div>

            <div>
              <i class="fa-solid fa-circle-info"></i>
              ${item.needBridgeDay ? "Bridge day needed" : "No bridge day needed"}
            </div>
          </div>

          <div class="plan-card-actions">
            <button class="btn-plan-remove">
              <i class="fa-solid fa-trash"></i> Remove
            </button>
          </div>
        </div>
      </div>
    `;
  }

  plansContent.innerHTML += weekData;

  attachRemoveListeners();
}
function displaySavedEvent() {
  savedEvent = JSON.parse(localStorage.getItem("eventData"));

  filterEventCount.innerHTML = savedEvent.length;
  savedAll.innerHTML =
    savedEvent.length + savedData.length + savedHoliData.length;
  statSaved.innerHTML =
    savedEvent.length + savedData.length + savedHoliData.length;

  document.getElementById("plans-count").innerHTML =
    savedEvent.length + savedData.length + savedHoliData.length;
  let eventsData = "";
  const months = [
    "Jan",
    "Feb",
    "Mar",
    "Apr",
    "May",
    "Jun",
    "Jul",
    "Aug",
    "Sep",
    "Oct",
    "Nov",
    "Dec",
  ];

  for (let i = 0; i < savedEvent.length; i++) {
    const item = savedEvent[i];

    const eventNow = new Date(item.dates.start.localDate);
    const eventYear = eventNow.getFullYear();
    const eventDay = eventNow.getDate();
    const eventMonth = months[eventNow.getMonth()];

    eventsData += `
<div class="plan-card">
        <span class="plan-card-type event">Event</span>
        <div class="plan-card-content">
          
        <h4>${item.name}</h4>
        <div class="plan-card-details">
          <div><i data-fa-i2svg=""><svg class="svg-inline--fa fa-calendar" aria-hidden="true" focusable="false" data-prefix="far" data-icon="calendar" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M152 24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H64C28.7 64 0 92.7 0 128v16 48V448c0 35.3 28.7 64 64 64H384c35.3 0 64-28.7 64-64V192 144 128c0-35.3-28.7-64-64-64H344V24c0-13.3-10.7-24-24-24s-24 10.7-24 24V64H152V24zM48 192H400V448c0 8.8-7.2 16-16 16H64c-8.8 0-16-7.2-16-16V192z"></path></svg></i>${eventMonth} ${eventDay}, ${eventYear}</div>
          <div><i data-fa-i2svg=""><svg class="svg-inline--fa fa-location-dot" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="location-dot" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 384 512" data-fa-i2svg=""><path fill="currentColor" d="M215.7 499.2C267 435 384 279.4 384 192C384 86 298 0 192 0S0 86 0 192c0 87.4 117 243 168.3 307.2c12.3 15.3 35.1 15.3 47.4 0zM192 128a64 64 0 1 1 0 128 64 64 0 1 1 0-128z"></path></svg></i>${item._embedded.venues[0].city.name}, ${item.name.split(" ")[0]}. ${item._embedded.venues[0].country.name} </div>
        </div>
      
          <div class="plan-card-actions">
            <button class="btn-plan-remove" >
              <i data-fa-i2svg=""><svg class="svg-inline--fa fa-trash" aria-hidden="true" focusable="false" data-prefix="fas" data-icon="trash" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 448 512" data-fa-i2svg=""><path fill="currentColor" d="M135.2 17.7L128 32H32C14.3 32 0 46.3 0 64S14.3 96 32 96H416c17.7 0 32-14.3 32-32s-14.3-32-32-32H320l-7.2-14.3C307.4 6.8 296.3 0 284.2 0H163.8c-12.1 0-23.2 6.8-28.6 17.7zM416 128H32L53.2 467c1.6 25.3 22.6 45 47.9 45H346.9c25.3 0 46.3-19.7 47.9-45L416 128z"></path></svg></i> Remove
            </button>
          </div>
        </div>
      </div>
    `;
  }
  plansContent.innerHTML += eventsData;
  attachRemoveListeners();
}

function attachRemoveListeners() {
  const btnRemove = document.querySelectorAll(".btn-plan-remove");
  console.log(btnRemove);

  for (let index = 0; index < btnRemove.length; index++) {
    btnRemove[index].addEventListener("click", function () {
      removeItem(index);
    });
  }
}
function removeItem(index) {
  let savedHoliData = JSON.parse(localStorage.getItem("planContent"));
  let savedLongData = JSON.parse(localStorage.getItem("LongData"));
  let savedEvents = JSON.parse(localStorage.getItem("eventData"));

  let longIndex;
  Swal.fire({
    title: "Are you sure?",
    text: "You won't be able to revert this!",
    icon: "warning",
    showCancelButton: true,
    confirmButtonColor: "#3085d6",
    cancelButtonColor: "#d33",
    confirmButtonText: "Yes, delete it!",
  }).then((result) => {
    if (result.isConfirmed) {
      if (index < savedHoliData.length) {
        savedHoliData.splice(index, 1);
        localStorage.setItem("planContent", JSON.stringify(savedHoliData));
      } else {
        longIndex = index - savedHoliData.length;

        if (longIndex < savedLongData.length) {
          savedLongData.splice(longIndex, 1);
          localStorage.setItem("LongData", JSON.stringify(savedLongData));
        } else {
          const eventIndex = longIndex - savedLongData.length;
          savedEvents.splice(eventIndex, 1);
          localStorage.setItem("eventData", JSON.stringify(savedEvents));
        }
      }
      plansContent.innerHTML = "";
      displaySavedHoliday();
      displaySavedLongWeekends();
      displaySavedEvent();
      Swal.fire({
        title: "Deleted!",
        text: "Your file has been deleted.",
        icon: "success",
      });
    }
  });
}
for (let i = 0; i < planFilter.length; i++) {
  planFilter[i].addEventListener("click", function () {
    const current = document.querySelector(".plan-filter.active");
    if (current) current.classList.remove("active");
    this.classList.add("active");

    const dataFilter = this.getAttribute("data-filter");

    const plansContent = document.getElementById("plans-content");
    plansContent.innerHTML = "";

    if (dataFilter === "holiday" || dataFilter === "all") {
      const savedHoli = JSON.parse(localStorage.getItem("planContent"));

      if (savedHoli.length > 0) {
        displaySavedHoliday();
      }
    }

    if (dataFilter === "event" || dataFilter === "all") {
      const savedEvents = JSON.parse(localStorage.getItem("eventData"));
      if (savedEvents.length > 0) {
        displaySavedEvent();
      }
    }

    if (dataFilter === "longweekend" || dataFilter === "all") {
      const savedLong = JSON.parse(localStorage.getItem("LongData"));
      if (savedLong.length > 0) {
        displaySavedLongWeekends();
      }
    }
  });
}
const clearAllPlansBtn = document.getElementById("clear-all-plans-btn");

clearAllPlansBtn.addEventListener("click", function () {
  const holidays = JSON.parse(localStorage.getItem("planContent")) || [];
  const events = JSON.parse(localStorage.getItem("eventData")) || [];
  const longWeekends = JSON.parse(localStorage.getItem("LongData")) || [];
  if (
    holidays.length === 0 &&
    events.length === 0 &&
    longWeekends.length === 0
  ) {
    Swal.fire({
      title: "No Plans",
      text: "There are no saved plans to clear.",
      icon: "info",
    });
    return;
  }

  localStorage.setItem("planContent", "[]");
  localStorage.setItem("LongData", "[]");
  localStorage.setItem("eventData", "[]");

  plansContent.innerHTML = `
    <div class="empty-state">
      <div class="empty-icon">
        <i class="fa-solid fa-heart-crack"></i>
      </div>
      <h3>No Saved Plans Yet</h3>
      <p>Start exploring and save holidays, events, or long weekends you like!</p>
      <button class="btn-primary" onclick="navigateTo('discover')">
        <i class="fa-solid fa-compass"></i>
        Start Exploring
      </button>
    </div>
  `;

  // reset counters
  filterHolidayCount.textContent = 0;
  filterEventCount.textContent = 0;
  filterLwCount.textContent = 0;
  savedAll.textContent = 0;
  statSaved.textContent = 0;
});

document.getElementById("convert-btn").addEventListener("click", function () {
  const Toast = Swal.mixin({
    toast: true,
    position: "bottom-end",
    showConfirmButton: false,
    timer: 3000,
    timerProgressBar: false,
    didOpen: (toast) => {
      toast.onmouseenter = Swal.stopTimer;
      toast.onmouseleave = Swal.resumeTimer;
    },
  });
  Toast.fire({
    icon: "error",
    title: `Please fill in all fields`,
  });
});
// Plan saved
function showLoad() {
  document.querySelector(".load").classList.remove("hidden");
}
function hideLoad() {
  document.querySelector(".load").classList.add("hidden");
}
