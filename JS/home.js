let h1 = document.querySelector("h1");
let user = JSON.parse(localStorage.getItem("user"));
let logOut = document.getElementById("logOut");

if (user == null) {
  location.href = "signin.html";
}

h1.append(" ", user);

logOut.addEventListener("click", function () {
  localStorage.removeItem("user");
  location.href = "signin.html";
});
