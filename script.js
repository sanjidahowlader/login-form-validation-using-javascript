document.getElementById("loginForm").addEventListener("submit", function(e){
  e.preventDefault();

  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  if (!email || email.trim() === "") {
    alert("Email required");
    return;
  }
  console.log("Email:", email);
  console.log("Password:", password);

  if (!password || password.trim() === "") {
    alert("Password required");
    return;
  }

  alert("Login successful");
});
