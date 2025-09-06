<!-- assets/js/main.js -->
document.addEventListener("DOMContentLoaded", () => {
const includeElements = document.querySelectorAll("[data-include]");


includeElements.forEach(async (el) => {
const file = el.getAttribute("data-include");
try {
const response = await fetch(file);
if (!response.ok) throw new Error(`Error loading ${file}`);
const html = await response.text();
el.innerHTML = html;
} catch (err) {
console.error(err);
el.innerHTML = `<p>⚠️ ${file} 불러오기 실패</p>`;
}
});


// AOS 초기화
AOS.init({
duration: 800,
once: true,
});
});