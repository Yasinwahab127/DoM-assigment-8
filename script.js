// DOM-Assignment-7
// Submitted by Rizwan Ullah
// Local Storage (Data Persistence)

// Task-1 : Sava Data in Local Storage
let Name = [];

function savaName() {
  let name = document.getElementById("name").value;

  Name.push(name);

  localStorage.setItem("name", JSON.stringify(Name));
}

// Task 2: Display Saved Data
let NameShow = JSON.parse(localStorage.getItem("name")) || [];
document.getElementById("para-1").innerText = NameShow.join(", ");
function showName() {
  let name = document.getElementById("name-1").value;
  NameShow.push(name);
  localStorage.setItem("name", JSON.stringify(NameShow));
  document.getElementById("para-1").innerText = NameShow.join(", ");
  document.getElementById("name-1").value = "";
}
// .........................................................................
// Task 4: Remove Data
let NewName = localStorage.getItem("name-2") || "";

document.getElementById("para-2").innerText = NewName;
function UpdateName() {
  let name = document.getElementById("name-2").value;
  localStorage.setItem("name-2", name);
  document.getElementById("para-2").innerText = name;
  document.getElementById("name-2").value = "";
}
function removeName() {
  localStorage.removeItem("name-2");
  document.getElementById("para-2").innerText = "";
}
// ...................................................................
// Task 5: Dark Mode Persistence
let darkMode = localStorage.getItem("darkMode");
if (darkMode === "enabled") {
  document.body.classList.add("dark-mode");
}
function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
  if (document.body.classList.contains("dark-mode")) {
    localStorage.setItem("darkMode", "enabled");
  } else {
    localStorage.setItem("darkMode", "disabled");
  }
}
// ..................................................................
// Task 6: Clear All Storage
function clearAllData() {
  localStorage.clear();
}
// ...................................................................
// DOM-Assignment-8 is End///