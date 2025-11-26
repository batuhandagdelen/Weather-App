const API_KEY = "6731f801a479d9d49894f1330524c12f";

const BASE_URL = "https://api.openweathermap.org/data/2.5/weather";

//!ŞEHİR İSMİNE GÖRE APİ A İSTEK ATACAK FONKSİYON
const getWeatherData = async (city, units = "metric") => {
  const url = `${BASE_URL}?q=${city}&appid=${API_KEY}&units=${units}&lang=tr`;

  const res = await fetch(url);

  const data = await res.json();

  return data;
};

//!KOORDİNATLARA GÖRE HAVA DURUMU VERİSİNİ AL

const getWeatherByCoords = async (lat, lon, units = "metric") => {
  // istek atılacak url i hazırlama

  const url = `${BASE_URL}?lat=${lat}&lon=${lon}&units=${units}&appid=${API_KEY}`;

  const res = await fetch(url);

  return res.json();
};

//!PARAMETRE OLARAK GELN ÜLKE İÇİN BAYRAK URL İNİ OLUŞTURAN FONKSİYON

const getFlagUrl = (contryCode) =>
  `https://flagcdn.com/108x81/${contryCode.toLowerCase()}.png`;

export { getWeatherData, getFlagUrl, getWeatherByCoords };
