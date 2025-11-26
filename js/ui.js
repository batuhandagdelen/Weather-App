//!İMPORTS

import { cities } from "./constant.js";

//!ARAYÜZ ELEMANLARINA ERİŞ
const uiElements = {
  themeBtn: document.querySelector(".theme-btn"),
  locateBtn: document.querySelector("#locate-btn"),
  dataList: document.querySelector("#city-list"),
  searchForm: document.querySelector("#search-form"),
  searchInput: document.querySelector("#city-input"),
  errorContainer: document.querySelector("#error-massage"),
  loader: document.querySelector("#loader"),
  weatherContainer: document.querySelector(".weather-container"),
  recentChips: document.querySelector(".recent-chips"),
  unitToggle: document.querySelector(".unit-toggle"),
};

//!TEMA İKONUNU GÜNCELLEYECEK FONKSİYON

const updateThemeIcon = (theme) => {
  const icon = uiElements.themeBtn.querySelector("i");
  icon.className = theme === "light" ? "bi bi-moon-fill" : "bi bi-sun-fill";
};

//!DATALİST İÇERİSİNE TÜM ŞEHİRLERİ RENDERLAYACAK FONKSİYON

const renderCityList = () => {
  cities.forEach((city) => {
    const opt = document.createElement("option");
    opt.value = city;
    uiElements.dataList.appendChild(opt);
  });
};

//!HATA MESAJINI RENDERLAYACAK FONKSİYON

const renderError = (message) => {
  uiElements.errorContainer.textContent = message;

  uiElements.errorContainer.classList.add("show");
};

//!HATA MESAJINI KALDIRACAK FONKSİYON

const clearError = () => {
  uiElements.errorContainer.textContent = "";
  uiElements.errorContainer.classList.remove("show");
};

//!LOADERI GİZLE/GÖSTER FONKSİYONU

const setLoader = (visible) => {
  uiElements.loader.classList.toggle("show", visible);
};

//!UNİX ZAMAN FORMATINDA GELEN VERİYİ FORMATLAYAN FONKSİYON
const formatTime = (unixTime, units) => {
  // unix zaman formatını milisaniye formatına çevirip date içinde kullandık
  const d = new Date(unixTime * 1000);

  // zamanın içerisinde saat ve dakikayı al
  return d.toLocaleTimeString(units === "imperial" ? "en" : "tr", {
    hour: "2-digit",
    minute: "2-digit",
  });
};

//!EKRANA APİDEN GELEN BİLGİLERİ RENDERLAYACAK FONKSİYON

const renderWeatherData = (data, flagUrl, units = "metric") => {
  //hata varsa temizle

  clearError();

  //units parametresine göre ekrana renderlanacak sıcaklık birimini belirle

  const tempUnit = units === "imperial" ? "°F" : "°C";

  //units parametresine göre ekrana renderlanacak sıcaklık birimini belirle
  const speedUnit = units === "imperial" ? "mph" : "m/s";

  uiElements.weatherContainer.innerHTML = ` <article class="weather-card">
          
            <div class="weather-header">
              <div class="location-info">
                <h2>${data.name},${data.sys.country}</h2>
                <div><img src="${flagUrl}" alt="bayrak" /></div>
              </div>
              <p id="date">${new Date().toLocaleDateString("tr", {
                day: "2-digit",
                month: "long",
                year: "numeric",
              })}</p>
            </div>

            <div class="weather-info">
              <div class="temperature">
                <h3>${data.main.temp.toFixed(1)} ${tempUnit}</h3>
                <p>Hissedilen <span>${data.main.feels_like.toFixed(
                  1
                )} ${tempUnit}</span></p>
              </div>

              <div class="weather-icon">
                <img src="https://openweathermap.org/img/wn/${
                  data.weather[0].icon
                }@4x.png" />
                <p>${data.weather[0].description}</p>
              </div>
            </div>

        
            <div class="weather-details">
             
              <div class="details">
                <i class="bi bi-arrow-down"></i>
                <div>
                  <p>Min</p>
                  <b>${data.main.temp_min.toFixed(1)} ${tempUnit}</b>
                </div>
              </div>
            
              <div class="details">
                <i class="bi bi-arrow-up"></i>
                <div>
                  <p>Max</p>
                  <b>${data.main.temp_max.toFixed(1)} ${tempUnit}</b>
                </div>
              </div>
            
              <div class="details">
                <i class="bi bi-wind"></i>
                <div>
                  <p>Rüzgar Hızı</p>
                  <b>${data.wind.speed} ${speedUnit}</b>
                </div>
              </div>
         
              <div class="details">
                <i class="bi bi-wind"></i>
                <div>
                  <p>Rüzgar Derecesi</p>
                  <b>${data.wind.deg}°</b>
                </div>
              </div>
          
              <div class="details">
                <i class="bi bi-droplet"></i>
                <div>
                  <p>Nem</p>
                  <b>%${data.main.humidity} </b>
                </div>
              </div>
           
              <div class="details">
                <i class="bi bi-speedometer2"></i>
                <div>
                  <p>Basınç</p>
                  <b>${data.main.pressure}  hPa</b>
                </div>
              </div>
              
              <div class="details">
                <i class="bi bi-eye"></i>
                <div>
                  <p>Görüş</p>
                  <b>${data.visibility / 1000} km</b>
                </div>
              </div>
          
              <div class="details">
                <i class="bi bi-cloud"></i>
                <div>
                  <p>Bulut</p>
                  <b> % ${data.clouds.all} </b>
                </div>
              </div>
             
              <div class="details">
                <i class="bi bi-sun"></i>
                <div>
                  <p>Gün Doğumu</p>
                  <b>${formatTime(data.sys.sunrise, units)}</b>
                </div>
              </div>
       
              <div class="details">
                <i class="bi bi-moon"></i>
                <div>
                  <p>Gün Batımı</p>
                  <b>${formatTime(data.sys.sunset, units)}</b>
                </div>
              </div>
            </div>
          </article> `;
};

//!SON ARATILANLARI RENDERLAYACAK FONKSİYON

const renderRecentChips = (recentCities, onSelect) => {
  uiElements.recentChips.innerHTML = ``;

  recentCities.forEach((city) => {
    const btn = document.createElement("button");

    btn.type = "button";
    btn.className = "chip";
    btn.textContent = city;

    btn.addEventListener("click", () => onSelect(city));

    uiElements.recentChips.appendChild(btn);
  });
};

//!SEÇİLİ BİRİMİ GÜNCELLEYECEK FONKSİYON

const updateUnitToggle = (units) => {
  uiElements.unitToggle.querySelectorAll("button").forEach((btn) => {
    // butonun değeri seçilen birim değerine eşit mi
    const isActive = btn.value === units;
    btn.classList.toggle("active", isActive);
  });
};

export {
  uiElements,
  updateThemeIcon,
  renderCityList,
  renderError,
  clearError,
  setLoader,
  renderWeatherData,
  renderRecentChips,
  updateUnitToggle,
};
