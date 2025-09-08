document.getElementById("themeToggle").addEventListener("change", function () {
  document.body.classList.toggle("dark");
});
function fn() {
  let valid = true;

  const name = document.getElementById("valid01").value.trim();
  const mobile = document.getElementById("valid02").value.trim();
  const email = document.getElementById("valid03").value.trim();
  const password = document.getElementById("valid04").value;
  const cpassword = document.getElementById("valid05").value;
  const terms = document.getElementById("valid06").checked;

  const nameRegex = /^[A-Za-z\s]{6,}$/;
  const mobileRegex = /^\d{10}$/;
  const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d)(?=.*[^A-Za-z0-9]).{6,}$/;

  document.getElementById("name").innerHTML = "";
  document.getElementById("mobile").innerHTML = "";
  document.getElementById("mail").innerHTML = "";
  document.getElementById("pass1").innerHTML = "";
  document.getElementById("pass2").innerHTML = "";
  document.getElementById("check").innerHTML = "";

  const userData = { name, mobile, email, password };

  const storedUsers = JSON.parse(localStorage.getItem("users")) || [];
  const duplicate = storedUsers.find(
    (user) => user.name === name && user.email === email
  );

  if (duplicate) {
    alert("This user data already exists.");
    return false;
  }

  if (!nameRegex.test(name)) {
    document.getElementById("name").innerHTML =
      "* Name must be at least 6 alphabetic characters";
    valid = false;
  }

  if (!mobileRegex.test(mobile)) {
    document.getElementById("mobile").innerHTML =
      "* Mobile must be 10 digits only";
    valid = false;
  }

  if (!emailRegex.test(email)) {
    document.getElementById("mail").innerHTML = "* Enter a valid email address";
    valid = false;
  }

  if (!passwordRegex.test(password)) {
    document.getElementById("pass1").innerHTML =
      "* Password must have letters, numbers & special character";
    valid = false;
  }

  if (cpassword !== password) {
    document.getElementById("pass2").innerHTML = "* Passwords do not match";
    valid = false;
  }

  if (!terms) {
    document.getElementById("check").innerHTML =
      "* Please accept the terms and conditions";
    valid = false;
  }

  if (valid) {
    storedUsers.push(userData);
    localStorage.setItem("users", JSON.stringify(storedUsers));

    // Hide form
    document.querySelector(".form-container").style.display = "none";

    // Show full-screen message
    const successDiv = document.getElementById("successMessage");
    const welcomeText = document.getElementById("welcomeText");
    const countdownNumber = document.getElementById("countdownNumber");

    welcomeText.innerHTML = `✅ Form submitted successfully.<br>Welcome <strong>${name}</strong> to my website!`;

    successDiv.classList.remove("d-none");

    // Play sound
    const beep = new Audio(
      "https://www.soundjay.com/button/sounds/beep-07.mp3"
    );
    beep.play();

    // Start countdown
    let timeLeft = 15;
    const countdownInterval = setInterval(() => {
      timeLeft--;
      countdownNumber.innerText = timeLeft;
      if (timeLeft <= 0) {
        clearInterval(countdownInterval);
        window.location.href = "https://10015.io";
      }
    }, 1000);
  }

  return false;
}
