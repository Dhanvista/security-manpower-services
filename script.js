"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const primaryNav = document.querySelector("#primary-nav");
const contactForm = document.querySelector("#contact-form");
const formFeedback = document.querySelector("#form-feedback");
const whatsappButton = document.querySelector("#whatsapp-submit");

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

if (contactForm) {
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
    const contactEmail = "ZZZPGMS@GMAIL.COM";

    window.location.href = `mailto:${contactEmail}?subject=${subject}&body=${body}`;
    formFeedback.textContent = "Your email app is opening with the enquiry details.";
  });
}

if (whatsappButton && contactForm && formFeedback) {
  whatsappButton.addEventListener("click", () => {
    if (!contactForm.reportValidity()) return;

    const formData = new FormData(contactForm);
    const message = encodeURIComponent(
      [
        "Hello ZZZ Plus, I would like to place a service order.",
        `Name: ${formData.get("name")}`,
        `Phone: ${formData.get("phone")}`,
        `Service: ${formData.get("service")}`,
        `Requirement: ${formData.get("message") || "Not specified"}`,
      ].join("\n"),
    );

    window.open(`https://wa.me/919910256205?text=${message}`, "_blank", "noopener,noreferrer");
    formFeedback.textContent = "WhatsApp is opening with your order details.";
  });
}
