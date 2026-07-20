const tabs = document.querySelectorAll(".tab");
const lessons = document.querySelectorAll(".lesson");
 
tabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    tabs.forEach((t) => t.classList.remove("active"));
    tab.classList.add("active");
 
    lessons.forEach((lesson) => {
      lesson.classList.remove("visible");
      if (lesson.id === tab.dataset.target) {
        lesson.classList.add("visible");
      }
    });
  });
});
 
// Interactive counter demo for the JS lesson
const counterBtn = document.getElementById("counterBtn");
let count = 0;
 
counterBtn.addEventListener("click", () => {
  count++;
  counterBtn.textContent = `Clicked ${count} times`;
});
 