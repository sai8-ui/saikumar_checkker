const password = document.getElementById("password");
const strength = document.getElementById("strength");
const suggestions = document.getElementById("suggestions");

password.addEventListener("input", () => {
  const val = password.value;
  let msg = "";
  let suggest = [];

  if (val.length < 6) {
    msg = "Weak";
    strength.className = "weak";
    suggest.push("Use at least 8 characters.");
  } else if (val.match(/[A-Z]/) && val.match(/[0-9]/) && val.match(/[^a-zA-Z0-9]/)) {
    msg = "Strong";
    strength.className = "strong";
  } else {
    msg = "Medium";
    strength.className = "medium";
    if (!val.match(/[A-Z]/)) suggest.push("Add an uppercase letter.");
    if (!val.match(/[0-9]/)) suggest.push("Add a number.");
    if (!val.match(/[^a-zA-Z0-9]/)) suggest.push("Add a special character.");
  }

  strength.textContent = "Strength: " + msg;
  suggestions.textContent = suggest.length ? "Suggestions: " + suggest.join(" ") : "";
});
