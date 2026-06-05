
let form = document.querySelector(".contactForm");
let email = document.querySelector(".email-input");


let errEmail = document.querySelector(".error-msg");

// Grab the cards
let formCard = document.querySelector(".form-card");
let successCard = document.querySelector(".success-card");

// Grab the confirmed email span and dismiss button
let confirmedEmail = document.querySelector(".confirmed-email");
let dismissBtn = document.querySelector(".dismiss-btn");

// A function to show error messages
let showError = (see, errMsg, inputBorder) => {
  if (see) {
    errMsg.style.display = "block";
    inputBorder.style.borderColor = "var(--Red)";
    inputBorder.style.backgroundColor = "hsl(4, 100%, 96%)";
    inputBorder.style.color = "var(--Red)";
  } else {
    errMsg.style.display = "none";
    inputBorder.style.borderColor = "";
    inputBorder.style.backgroundColor = "";
    inputBorder.style.color = "";
  }
};


let isValidEmail = (value) => {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
};


let showSuccess = (userEmail) => {
  confirmedEmail.textContent = userEmail;
  formCard.style.display = "none";
  successCard.style.display = "flex";
};

// FORM EVENT
form.addEventListener("submit", (e) => {
  e.preventDefault();

  let isValid = true;

  
  if (email.value.trim() === "" || !isValidEmail(email.value.trim())) {
    showError(true, errEmail, email);
    isValid = false;
  } else {
    showError(false, errEmail, email);
  }

  
  if (isValid) {
    let userData = {
      email: email.value.trim(),
    };
    console.log("Form Submitted Successfully", userData);

    showSuccess(userData.email);

    form.reset();
  }
});

// dismiss
dismissBtn.addEventListener("click", () => {
  successCard.style.display = "none";
  formCard.style.display = "";
  showError(false, errEmail, email);
});
