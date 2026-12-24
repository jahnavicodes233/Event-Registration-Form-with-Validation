const form = document.querySelector("#registrationForm");
const confirmation = document.querySelector("#confirmation");
const status = document.querySelector("#formStatus");
const summary = document.querySelector("#summary");
const fields = ["name", "email", "phone", "year", "workshop", "terms"];

function setError(field, message) {
  const error = document.querySelector(`#${field}Error`);
  error.textContent = message;
  if (field === "workshop") {
    document.querySelectorAll('input[name="workshop"]').forEach(input => {
      if (message) input.setAttribute("aria-invalid", "true");
      else input.removeAttribute("aria-invalid");
    });
  } else {
    const input = document.querySelector(`#${field}`);
    if (message) input.setAttribute("aria-invalid", "true");
    else input.removeAttribute("aria-invalid");
  }
}

function validateField(field) {
  let message = "";
  if (field === "name" && !document.querySelector("#name").value.trim()) {
    message = "Please enter your full name.";
  } else if (field === "email") {
    const value = document.querySelector("#email").value.trim();
    if (!value) message = "Please enter your email address.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value)) message = "Enter a valid email address (example: name@example.com).";
  } else if (field === "phone") {
    const value = document.querySelector("#phone").value.trim();
    if (!value) message = "Please enter your phone number.";
    else if (!/^\d{10}$/.test(value)) message = "Phone number must contain exactly 10 digits.";
  } else if (field === "year" && !document.querySelector("#year").value) {
    message = "Please select your year of study.";
  } else if (field === "workshop" && !document.querySelector('input[name="workshop"]:checked')) {
    message = "Please choose one workshop.";
  } else if (field === "terms" && !document.querySelector("#terms").checked) {
    message = "Please agree to the terms before submitting.";
  }
  setError(field, message);
  return !message;
}

function validateAll() {
  return fields.map(validateField).every(Boolean);
}

form.addEventListener("submit", event => {
  event.preventDefault();
  status.textContent = "";
  if (!validateAll()) {
    status.textContent = "⚠ Please correct the errors shown above.";
    const firstInvalid = form.querySelector('[aria-invalid="true"]') ||
      (document.querySelector("#termsError").textContent ? document.querySelector("#terms") : null);
    firstInvalid?.focus();
    return;
  }

  const data = new FormData(form);
  const entries = [
    ["Name", data.get("name").trim()],
    ["Email", data.get("email").trim()],
    ["Phone", data.get("phone").trim()],
    ["Year of study", data.get("year")],
    ["Workshop", data.get("workshop")]
  ];
  summary.replaceChildren();
  for (const [label, value] of entries) {
    const dt = document.createElement("dt");
    const dd = document.createElement("dd");
    dt.textContent = label;
    dd.textContent = value;
    summary.append(dt, dd);
  }
  form.hidden = true;
  confirmation.hidden = false;
  document.querySelector("#confirmationTitle").focus();
});

form.addEventListener("input", event => {
  const field = event.target.name === "workshop" ? "workshop" : event.target.id;
  if (fields.includes(field)) validateField(field);
});
form.addEventListener("change", event => {
  const field = event.target.name === "workshop" ? "workshop" : event.target.id;
  if (fields.includes(field)) validateField(field);
});

document.querySelector("#registerAgain").addEventListener("click", () => {
  form.reset();
  fields.forEach(field => setError(field, ""));
  status.textContent = "";
  confirmation.hidden = true;
  form.hidden = false;
  document.querySelector("#name").focus();
});
