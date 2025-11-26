import { getWeatherData, getFlagUrl, getWeatherByCoords } from "./api.js";
import {
  clearError,
  renderCityList,
  renderError,
  renderRecentChips,
  renderWeatherData,
  setLoader,
  uiElements,
  updateThemeIcon,
  updateUnitToggle,
} from "./ui.js";

//! PROJEDE TUTULAN VERİLER

const STATE = {
  theme: localStorage.getItem("theme") || "dark",
  recent: JSON.parse(localStorage.getItem("recent") || "[]"),
  units: localStorage.getItem("units") || "metric",
};

//!PROJE İLK YÜKLENDİĞİNDE
const body = document.body;
// body e tema değerini attribute olarak ekle

body.setAttribute("data-theme", STATE.theme);

// sayfa ilk yüklendiğinde doğru iconun gelmesi için
updateThemeIcon(STATE.theme);

//!FONKSİYONLAR

//!MEVCUT DEĞERLERİ LOCAL STORAGE A KAYDEDECEK FONKSİYON
const persist = () => {
  localStorage.setItem("theme", STATE.theme);
  localStorage.setItem("recent", JSON.stringify(STATE.recent));
};

//!SON ARATILANLARI EKLEME YAPAN FONKSİYON

const pushRecent = (city) => {
  const update = [
    city,
    ...STATE.recent.filter((c) => c.toLowerCase() !== city.toLowerCase()),
  ].slice(0, 6);
  STATE.recent = update;
  //*SON ARATILANLARI EKRANA RENDERLA
  renderRecentChips(STATE.recent, (city) => {
    uiElements.searchInput.value = city;
    handleSearch(city);
  });

  persist();
};

//! FORM GÖNDERİLİNCE ÇALIŞAN FONKSİYON
const handleSearch = async (city) => {
  //şehir ismini al
  const name = city.trim();

  // şehir ismi girilmediyse hata render et

  if (!name) {
    renderError("Lütfen şehir ismi giriniz...");
    return;
  }

  //önceden hata varsa temizle

  clearError();

  //Loader ekle çıkar

  setLoader(true);

  try {
    //apiden verileri
    const data = await getWeatherData(city, STATE.units);

    // şehir bulamazsa ekrana hatayı renderla

    if (data.cod === "404") {
      return renderError("Şehir Bulunamadı...");
    }

    // bayrak için url oluştur

    const flagUrl = getFlagUrl(data.sys.country);

    // son aratılanları güncelle

    pushRecent(name);

    //ekrana hava durumu verilerini renderla

    renderWeatherData(data, flagUrl, STATE.units);
  } catch (error) {
    renderError("Şehir Bulunamadı...");
  } finally {
    setLoader(false);
  }
};

//!KULLANICININ KONUMUNA GÖRE ARAYACAK FONKSİYON

const handleGeoSearch = () => {
  window.navigator.geolocation.getCurrentPosition(
    // kullanıcı izin vcerirse

    async (position) => {
      //kullanıcının enlem ve boylamına eriş
      const { latitude, longitude } = position.coords;

      // ekrana loader renderla
      setLoader(true);

      // api a hava durumu için istek at

      const data = await getWeatherByCoords(latitude, longitude, STATE.units);

      // loaderı gizle
      setLoader(false);

      // bayrak için url oluştur
      const flagUrl = getFlagUrl(data.sys.country);

      //ekrana hava durumu verilerini renderla

      renderWeatherData(data, flagUrl, STATE.units);

      // son aratılanı güncelle

      pushRecent(data.name);
    },

    //kullanıcı izin vermezse

    () => {
      renderError("Konum bilgisi alınamadı");
    }
  );
};

//!OLAYLAR

//!SAYFA YÜKLENDİĞİNDE

document.addEventListener("DOMContentLoaded", () => {
  // sayfa ilk yüklendiğinde kullanıcının kendi konumunu renderla

  handleGeoSearch();

  // datalist i render ert
  renderCityList();
  //*SON ARATILANLARI EKRANA RENDERLA
  renderRecentChips(STATE.recent, (city) => {
    uiElements.searchInput.value = city;
    handleSearch(city);
  });

  // son seçilen birime active classı ver
  updateUnitToggle(nextUnits);
});

//! FORM GÖNDERİLDİĞİNDE

document.addEventListener("submit", (e) => {
  //sayfa yenilenmesini engelle
  e.preventDefault();

  const city = uiElements.searchInput.value;

  handleSearch(city);
});

//!TEMA BUTONUNA TIKLANMA OLAYINI İZLE

uiElements.themeBtn.addEventListener("click", () => {
  //eğer light ise dark, dark ise light yap
  STATE.theme = STATE.theme === "light" ? "dark" : "light";
  // yeni themayı html ye ekle
  body.setAttribute("data-theme", STATE.theme);
  // yeni tema değerini localstorage a kaydet
  persist();
  // İconu güncelle
  updateThemeIcon(STATE.theme);
});

//! KONUM BUTONUNA TIKLANMA OLAYINI İZLE

uiElements.locateBtn.addEventListener("click", handleGeoSearch);

//!BİRİM ALANINA TIKLANDIĞINDA

uiElements.unitToggle.querySelectorAll("button").forEach((btn) => {
  btn.addEventListener("click", () => {
    //hangi birim seçildi
    const nextUnits = btn.value;

    if (STATE.units === nextUnits) return;

    // seçili birimin tutulduğu değişkeni güncelle
    STATE.units = nextUnits;

    //seçilen birimi active et

    updateUnitToggle(nextUnits);

    //Local storage a son güncellemeleri kaydet

    handleSearch(STATE.recent[0]);
  });
});
