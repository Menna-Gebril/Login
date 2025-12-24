let userEmail = document.getElementById("userEmail");
let userPassword = document.getElementById("userPassword");
let login = document.getElementById("login");
let allUsers = [];
let currentUsr;
if (localStorage.getItem("usersContainer") != null) {
  allUsers = JSON.parse(localStorage.getItem("usersContainer"));
}

login.addEventListener("click", function () {
  if (userEmail.value === "" || userPassword.value === "") {
    document.getElementById("msg").classList.remove("d-none");
    document.getElementById("incorrect").classList.add("d-none");
    return;
  }

  let isCorrect = false;

  for (let i = 0; i < allUsers.length; i++) {
    if (
      allUsers[i].email === userEmail.value &&
      allUsers[i].password === userPassword.value
    ) {
      isCorrect = true;
      localStorage.setItem("user", JSON.stringify(allUsers[i].name));
      break;
    }
  }

  if (isCorrect) {
    document.getElementById("incorrect").classList.add("d-none");
    document.getElementById("msg").classList.add("d-none");
    setTimeout(function () {
      location.href = "home.html";
    }, 1000);
  } else {
    document.getElementById("incorrect").classList.remove("d-none");
    document.getElementById("msg").classList.add("d-none");
  }
});
