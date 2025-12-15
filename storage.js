const STORAGE_KEY = "weatherCity";

export function saveCity(city) {
  localStorage.setItem(STORAGE_KEY, city);
}

export function loadCity() {
  return localStorage.getItem(STORAGE_KEY);
}
