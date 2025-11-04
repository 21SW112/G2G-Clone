let scrollTimer;
const header = document.getElementById('mainHeader');
const headerTitle = document.getElementById('headerTitle');
const headerBtn1 = document.getElementById('headerBtn1');
const headerBtn2 = document.getElementById('headerBtn2');

 const modeToggle = document.getElementById("modeToggle");
  const body = document.body;
  const icon = modeToggle.querySelector("i");
  const text = modeToggle.querySelector("span");

window.addEventListener('scroll', () => {
  // While scrolling → transparent header + white text
  header.style.backgroundColor = "transparent";
  headerTitle.style.color = "white";
  headerBtn1.style.borderColor = "white";
  headerBtn2.style.borderColor = "white";
  headerBtn1.style.color = "white";
  headerBtn2.style.color = "red";

  clearTimeout(scrollTimer);

  // Detect scroll stop
  scrollTimer = setTimeout(() => {
    if (window.scrollY === 0) {
      // If at top → keep transparent
      header.style.backgroundColor = "transparent";
      headerTitle.style.color = "white";
      headerBtn1.style.borderColor = "white";
      headerBtn2.style.borderColor = "white";
      headerBtn1.style.color = "white";
      headerBtn2.style.color = "red";
    } else {
      // If not at top → white header + red buttons
      header.style.backgroundColor = "white";
      header.style.color = "black";
      headerTitle.style.color = "red";
      headerBtn1.style.borderColor = "red";
      headerBtn2.style.borderColor = "red";
      headerBtn1.style.color = "red";
      headerBtn2.style.color = "red";
    }
  }, 200); // Adjust delay if needed
});


 modeToggle.addEventListener("click", () => {
    body.classList.toggle("night-mode");

    if (body.classList.contains("night-mode")) {
      icon.classList.replace("fa-sun", "fa-moon");
      text.textContent = "Night mode";
    } else {
      icon.classList.replace("fa-moon", "fa-sun");
      text.textContent = "Day mode";
    }
  });






