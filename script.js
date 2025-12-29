function registerUser(e) {
  e.preventDefault();

  let reader = new FileReader();
  let photo = document.getElementById("photo").files[0];

  reader.onload = function () {
    let user = {
      fname: fname.value,
      lname: lname.value,
      email: email.value,
      password: password.value,
      phone: phone.value,
      photo: reader.result
    };

    localStorage.setItem("user", JSON.stringify(user));
    alert("Registration Successful!");
    window.location.href = "login.html";
  };

  if (photo) reader.readAsDataURL(photo);
}

function loginUser(e) {
  e.preventDefault();

  let storedUser = JSON.parse(localStorage.getItem("user"));

  if (
    loginEmail.value === storedUser.email &&
    loginPassword.value === storedUser.password
  ) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid Credentials");
  }
}

function loadDashboard() {
  if (!localStorage.getItem("loggedIn")) {
    window.location.href = "login.html";
  }

  let user = JSON.parse(localStorage.getItem("user"));
  document.getElementById("name").innerText = user.fname + " " + user.lname;
  document.getElementById("email").innerText = user.email;
  document.getElementById("phone").innerText = user.phone;
  document.getElementById("profileImg").src = user.photo;
}

function logout() {
  localStorage.removeItem("loggedIn");
  window.location.href = "login.html";
}
