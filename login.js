// ---------- LOGIN FORM ----------
function loginUser(event) {
  event.preventDefault();                    // stop page from reloading

  const email    = document.getElementById("login-email").value.trim();
  const password = document.getElementById("login-password").value;
  const msg      = document.getElementById("login-msg");

  if (email === "" || password === "") {
    msg.style.color = "red";
    msg.textContent = "Please fill in all the fields.";
  } else if (!email.includes("@")) {
    msg.style.color = "red";
    msg.textContent = "Please enter a valid email.";
  } else if (password.length < 6) {
    msg.style.color = "red";
    msg.textContent = "Password must be at least 6 characters.";
  } else {
    // Demo login: use the part before "@" as the user name
    const userName = email.split("@")[0];
    localStorage.setItem("quickbiteUser", userName);   // remember the user
    msg.style.color = "green";
    msg.textContent = "Login successful! Redirecting...";
    setTimeout(function () { window.location.href = "index.html"; }, 1000);
  }
  return false;
}
