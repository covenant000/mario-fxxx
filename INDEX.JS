// Modal Controls
function openModal(id) {
  document.getElementById(id).style.display = "flex";
}
function closeModal(id) {
  document.getElementById(id).style.display = "none";
}
window.onclick = function (event) {
  document.querySelectorAll(".modal").forEach((m) => {
    if (event.target == m) m.style.display = "none";
  });
};

// Signup/Login
function signup() {
  const name = document.getElementById("signupName").value;
  const email = document.getElementById("signupEmail").value;
  const password = document.getElementById("signupPassword").value;
  if (!name || !email || !password) {
    alert("Please fill all fields!");
    return;
  }
  const users = JSON.parse(localStorage.getItem("users")) || {};
  if (users[email]) {
    alert("Email already exists!");
    return;
  }
  const newUser = {
    name,
    email,
    password,
    balance: 1000,
    activities: [`Account created on ${new Date().toLocaleString()}`],
  };
  users[email] = newUser;
  localStorage.setItem("users", JSON.stringify(users));
  localStorage.setItem("currentUser", email);
  alert("Account created successfully!");
  closeModal("signupModal");
  window.location.href = "dashboard.html";
}
function login() {
  const email = document.getElementById("loginEmail").value;
  const password = document.getElementById("loginPassword").value;
  const users = JSON.parse(localStorage.getItem("users")) || {};
  const user = users[email];
  if (user && user.password === password) {
    user.activities.push(`Logged in on ${new Date().toLocaleString()}`);
    localStorage.setItem("users", JSON.stringify(users));
    localStorage.setItem("currentUser", email);
    alert("Login successful!");
    closeModal("loginModal");
    window.location.href = "dashboard.html";
  } else {
    alert("Invalid email or password!");
  }
}

// Add JWT token handling instead of just localStorage
class AuthManager {
  static async login(email, password) {
    // Implement proper API authentication
    const response = await fetch("/api/auth/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password }),
    });

    if (response.ok) {
      const { token, user } = await response.json();
      localStorage.setItem("authToken", token);
      localStorage.setItem("currentUser", JSON.stringify(user));
      return user;
    }
    throw new Error("Authentication failed");
  }

  static verifyToken() {
    const token = localStorage.getItem("authToken");
    if (!token) return false;

    // Verify token validity (implement proper JWT verification)
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp > Date.now() / 1000;
    } catch {
      return false;
    }
  }
}

// Check if user is logged in, redirect to dashboard
const currentUser = localStorage.getItem("currentUser");
if (currentUser) {
  window.location.href = "dashboard.html";
}
