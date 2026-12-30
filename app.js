(function () {
  "use strict";

  const form = document.getElementById("demoForm");
  const emailInput = document.getElementById("email");
  const result = document.getElementById("result");
  const resultEmail = document.getElementById("resultEmail");
  const errorEl = document.getElementById("error");
  const resetBtn = document.getElementById("resetBtn");

  // Simple format check for the demo UI; no network requests, no storage.
  const looksLikeEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const value = emailInput.value.trim();
    if (!looksLikeEmail(value)) {
      errorEl.textContent = "Enter a valid email address (for example name@example.com).";
      errorEl.hidden = false;
      result.hidden = true;
      return;
    }
    errorEl.hidden = true;
    resultEmail.textContent = value;
    result.hidden = false;
  });

  resetBtn.addEventListener("click", () => {
    emailInput.value = "";
    result.hidden = true;
    errorEl.hidden = true;
    emailInput.focus();
  });

  document.getElementById("accessBtn").addEventListener("click", function (event) {
  event.preventDefault();

  const emailInput = document.getElementById("email");

  if (!emailInput.value.trim()) {
    emailInput.focus();
    emailInput.setCustomValidity("Please enter your email address.");
    emailInput.reportValidity();
    return;
  }

  emailInput.setCustomValidity("");
  //window.location.href = "recovery-success-neutral.html";

  form.requestSubmit();
});

const DEMO_DURATION = 30 * 60 * 1000;
const TIMER_KEY = "brand_demo_expiry";

function startDemoTimer() {
  let expiry = localStorage.getItem(TIMER_KEY);

  if (!expiry) {
    expiry = Date.now() + DEMO_DURATION;
    localStorage.setItem(TIMER_KEY, expiry);
  }

  function updateTimer() {
    const remaining = Number(expiry) - Date.now();

    if (remaining <= 0) {
      localStorage.removeItem(TIMER_KEY);
      window.location.href = "recovery-success-natural.h";
      return;
    }

    setTimeout(updateTimer, 1000);
  }

  updateTimer();
}

})();
