// Register function
function register() {
  const username = document.getElementById("regUsername").value;
  const password = document.getElementById("regPassword").value;

  if (username && password) {
    localStorage.setItem("username", username);
    localStorage.setItem("password", password);
    alert("Registration successful!");
    window.location.href = "index.html";
  } else {
    alert("Please fill in all fields.");
  }
}

// Login function
function login() {
  const username = document.getElementById("loginUsername").value;
  const password = document.getElementById("loginPassword").value;

  const storedUsername = localStorage.getItem("username");
  const storedPassword = localStorage.getItem("password");

  if (username === storedUsername && password === storedPassword) {
    localStorage.setItem("loggedIn", "true");
    window.location.href = "home.html";
  } else {
    alert("Invalid username or password!");
  }
}

// Check if user is logged in
function checkLogin() {
  const loggedIn = localStorage.getItem("loggedIn");
  const username = localStorage.getItem("username");

  if (loggedIn !== "true") {
    window.location.href = "index.html";
  } else {
    document.getElementById("welcomeUser").innerText = Hello, ${username}!;
  }
}

// Logout function
function logout() {
  localStorage.setItem("loggedIn", "false");
  window.location.href = "index.html";
}