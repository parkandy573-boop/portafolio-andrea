(() => {
  "use strict";

  const config = window.PORTFOLIO_CONFIG || {};
  const menuButton = document.querySelector(".menu-toggle");
  const siteNav = document.querySelector("#site-nav");
  const modal = document.querySelector("#project-modal");
  const form = document.querySelector("#contact-form");
  const status = document.querySelector("#form-status");

  if (menuButton && siteNav) {
    menuButton.addEventListener("click", () => {
      const isOpen = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isOpen));
      menuButton.setAttribute("aria-label", isOpen ? "Abrir menú" : "Cerrar menú");
      siteNav.classList.toggle("is-open", !isOpen);
    });

    siteNav.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        menuButton.setAttribute("aria-expanded", "false");
        menuButton.setAttribute("aria-label", "Abrir menú");
        siteNav.classList.remove("is-open");
      });
    });
  }

  document.querySelectorAll(".detail-trigger").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.project === "organizaia" && modal?.showModal) modal.showModal();
    });
  });

  modal?.querySelector(".modal-close")?.addEventListener("click", () => modal.close());
  modal?.addEventListener("click", (event) => {
    if (event.target === modal) modal.close();
  });

  const emailLink = document.querySelector("#public-email");
  if (config.contactEmail && emailLink) {
    emailLink.href = `mailto:${config.contactEmail}`;
    emailLink.hidden = false;
  }

  const socials = document.querySelector(".social-links");
  if (socials && config.githubUrl) {
    const link = document.createElement("a");
    link.href = config.githubUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "GitHub ↗";
    socials.prepend(link);
    socials.querySelector(".profile-pending")?.remove();
  }
  if (socials && config.linkedinUrl) {
    const link = document.createElement("a");
    link.href = config.linkedinUrl;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.textContent = "LinkedIn ↗";
    socials.append(link);
    const pending = [...socials.querySelectorAll(".profile-pending")].find((item) => item.textContent.includes("LinkedIn"));
    pending?.remove();
  }

  form?.addEventListener("submit", (event) => {
    event.preventDefault();
    status.classList.remove("error", "success");

    const name = form.elements.name.value.trim();
    const senderEmail = form.elements.email.value.trim();
    const message = form.elements.message.value.trim();

    if (name.length < 2 || message.length < 10 || !form.elements.email.validity.valid) {
      status.textContent = "Revisa tu nombre, correo y mensaje. El mensaje debe tener al menos 10 caracteres.";
      status.classList.add("error");
      if (!form.checkValidity()) form.reportValidity();
      return;
    }

    if (!config.contactEmail) {
      status.textContent = "La validación está lista. Para recibir mensajes, Andrea debe agregar un correo profesional en js/config.js antes de publicar.";
      status.classList.add("error");
      return;
    }

    const subject = encodeURIComponent(`Mensaje desde el portafolio de Andrea - ${name}`);
    const body = encodeURIComponent(`${message}\n\nDe: ${name}\nCorreo: ${senderEmail}`);
    window.location.href = `mailto:${config.contactEmail}?subject=${subject}&body=${body}`;
    status.textContent = "Se preparó el mensaje en tu aplicación de correo.";
    status.classList.add("success");
    form.reset();
  });

  const year = document.querySelector("#current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();

