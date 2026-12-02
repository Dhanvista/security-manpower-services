"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");

document.querySelector("#current-year").textContent = new Date().getFullYear();

menuToggle.addEventListener("click", () => {
  const isExpanded = menuToggle.getAttribute("aria-expanded") === "true";
  menuToggle.setAttribute("aria-expanded", String(!isExpanded));
  primaryNav.classList.toggle("is-open", !isExpanded);
});

primaryNav.addEventListener("click", (event) => {
  if (event.target.closest("a")) {
    menuToggle.setAttribute("aria-expanded", "false");
    primaryNav.classList.remove("is-open");
  }
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.reportValidity()) return;

  const formData = new FormData(contactForm);
  const subject = encodeURIComponent(`Service enquiry from ${formData.get("name")}`);
  const body = encodeURIComponent(
    [
      `Name: ${formData.get("name")}`,
      `Phone: ${formData.get("phone")}`,
      `Service: ${formData.get("service")}`,
      `Requirement: ${formData.get("message") || "Not specified"}`,
    ].join("\n"),
  );
  const contactEmail = "YOUR_EMAIL_ADDRESS";

  if (contactEmail === "YOUR_EMAIL_ADDRESS") {
    formFeedback.textContent =
      "The enquiry form is not configured. Add the ZZZPlus business email in script.js before using it.";
    return;
  }

  window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
  formFeedback.textContent = "Your email app is opening with the enquiry details.";
});
