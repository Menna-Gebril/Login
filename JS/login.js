let userName = document.getElementById("userName");
let userEmail = document.getElementById("userEmail");
let userPassword = document.getElementById("userPassword");
let signUp = document.getElementById("signUp");
let allUsers = [];
let inputData = document.getElementById("inputData");
function validationInputs(element, msgId) {
  let text = element.value;
  let regex = {
    userName: /^[A-Za-z ]{3,20}$/,
    userEmail: /^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/,
    userPassword: /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)[A-Za-z\d]{6,20}$/,
  };

  let msgError = document.getElementById(msgId);

  if (regex[element.id].test(text)) {
    element.classList.add("is-valid");
    document.getElementById("msg").classList.add("d-none");
    document.getElementById("invalidData").classList.add("d-none");
    element.classList.remove("is-invalid");
    msgError.classList.add("d-none");

    return true;
  } else {
    element.classList.remove("is-valid");
    element.classList.add("is-invalid");
    msgError.classList.remove("d-none");
    return false;
  }
}

inputData.addEventListener("input", function (e) {
  let input = e.target;
  if (input.tagName === "INPUT") {
    let msgId = "";
    if (input.id === "userName") msgId = "msgName";
    else if (input.id === "userEmail") msgId = "msgEmail";
    else if (input.id === "userPassword") msgId = "msgPassword";
    validationInputs(input, msgId);
  }
});

if (localStorage.getItem("usersContainer") != null) {
  allUsers = JSON.parse(localStorage.getItem("usersContainer"));
}

signUp.addEventListener("click", function () {
  if (
    userName.value === "" ||
    userEmail.value === "" ||
    userPassword.value === ""
  ) {
    document.getElementById("msg").classList.remove("d-none");
    return;
  }

  let isExist = false;

  for (let i = 0; i < allUsers.length; i++) {
    if (allUsers[i].email.toLowerCase() === userEmail.value.toLowerCase()) {
      isExist = true;
      break;
    }
  }

  if (isExist) {
    document.getElementById("existEmail").classList.remove("d-none");
    document.getElementById("msg").classList.add("d-none");
  } else {
    if (
      validationInputs(userName, "msgName") &&
      validationInputs(userEmail, "msgEmail") &&
      validationInputs(userPassword, "msgPassword")
    ) {
      let user = {
        name: userName.value,
        email: userEmail.value,
        password: userPassword.value,
      };

      allUsers.push(user);
      localStorage.setItem("usersContainer", JSON.stringify(allUsers));
      document.getElementById("success").classList.remove("d-none");
      document.getElementById("msg").classList.add("d-none");
      document.getElementById("existEmail").classList.add("d-none");

      setTimeout(function () {
        location.href = "signin.html";
      }, 1000);
    } else {
      document.getElementById("invalidData").classList.remove("d-none");
    }
  }
});
