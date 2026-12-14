import { siteConfig } from "./config.js";
import { services, aboutBlocks, testimonials } from "./content.js";

function buildWhatsAppUrl(customMessage) {
  const text = encodeURIComponent(customMessage || siteConfig.whatsappDefaultMessage);
  return `https://wa.me/${siteConfig.whatsappNumber}?text=${text}`;
}

function trackEvent(eventName, params = {}) {
  if (!siteConfig.analytics.enabled || typeof window.gtag !== "function") {
    return;
  }
  window.gtag("event", eventName, params);
}

function initAnalytics() {
  const { enabled, measurementId } = siteConfig.analytics;
  if (!enabled || !measurementId || !/^G-[A-Z0-9]+$/i.test(measurementId)) {
    return;
  }

  const script = document.createElement("script");
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(measurementId)}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function gtag() {
    window.dataLayer.push(arguments);
  };
  window.gtag("js", new Date());
  window.gtag("config", measurementId, { anonymize_ip: true });
}

function initNavigation() {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector("#primary-nav");
  if (!toggle || !nav) return;

  const closeMenu = () => {
    nav.classList.remove("is-open");
    toggle.setAttribute("aria-expanded", "false");
    toggle.setAttribute("aria-label", "Abrir menú de navegación");
  };

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute(
      "aria-label",
      isOpen ? "Cerrar menú de navegación" : "Abrir menú de navegación"
    );
  });

  nav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", closeMenu);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && nav.classList.contains("is-open")) {
      closeMenu();
      toggle.focus();
    }
  });
}

function renderServices() {
  const container = document.querySelector("#services-grid");
  if (!container) return;

  container.textContent = "";

  services.forEach((service) => {
    const card = document.createElement("article");
    card.className = "service-card";

    const media = document.createElement("div");
    media.className = "service-card-media";

    const img = document.createElement("img");
    img.src = service.image;
    img.alt = service.imageAlt;
    img.width = 640;
    img.height = 400;
    img.loading = "lazy";
    media.appendChild(img);

    const body = document.createElement("div");
    body.className = "service-card-body";

    const tag = document.createElement("span");
    tag.className = "service-tag";
    tag.textContent = service.category;

    const heading = document.createElement("h3");
    heading.textContent = service.title;

    const desc = document.createElement("p");
    desc.textContent = service.description;

    const cta = document.createElement("a");
    cta.className = "service-link";
    cta.href = buildWhatsAppUrl(service.whatsappText);
    cta.target = "_blank";
    cta.rel = "noopener noreferrer";
    cta.textContent = "Consultar por WhatsApp →";
    cta.addEventListener("click", () => {
      trackEvent("click_whatsapp", {
        link_location: "service_card",
        service_id: service.id
      });
    });

    body.append(tag, heading, desc, cta);
    card.append(media, body);
    container.appendChild(card);
  });
}

function renderAboutBlocks() {
  const container = document.querySelector("#about-pillars");
  if (!container) return;

  container.textContent = "";

  aboutBlocks.forEach((block) => {
    const card = document.createElement("article");
    card.className = "pillar-card";

    const heading = document.createElement("h3");
    heading.textContent = block.title;

    const text = document.createElement("p");
    text.textContent = block.text;

    card.append(heading, text);

    if (block.pending) {
      const badge = document.createElement("span");
      badge.className = "pillar-pending";
      badge.textContent = "Pendiente de información del cliente";
      card.appendChild(badge);
    }

    container.appendChild(card);
  });
}

function renderTestimonials() {
  const section = document.querySelector("#testimonios");
  const navItem = document.querySelector("#nav-testimonios-item");
  const container = document.querySelector("#testimonials-grid");

  if (!section || !container) return;

  if (!Array.isArray(testimonials) || testimonials.length === 0) {
    section.hidden = true;
    if (navItem) navItem.hidden = true;
    return;
  }

  section.hidden = false;
  if (navItem) navItem.hidden = false;
  container.textContent = "";

  testimonials.forEach((item) => {
    const card = document.createElement("blockquote");
    card.className = "testimonial-card";

    const quote = document.createElement("p");
    quote.textContent = `“${item.quote}”`;

    const footer = document.createElement("footer");
    footer.textContent = item.relation ? `${item.author} · ${item.relation}` : item.author;

    card.append(quote, footer);
    container.appendChild(card);
  });
}

function bindContactTracking() {
  document.querySelectorAll("[data-whatsapp-link]").forEach((el) => {
    el.href = buildWhatsAppUrl();
    el.addEventListener("click", () => {
      trackEvent("click_whatsapp", {
        link_location: el.dataset.trackLocation || "general"
      });
    });
  });

  document.querySelectorAll("[data-phone-link]").forEach((el) => {
    el.href = siteConfig.phoneHref;
    el.addEventListener("click", () => {
      trackEvent("click_phone", {
        link_location: el.dataset.trackLocation || "general"
      });
    });
  });

  document.querySelectorAll("[data-email-link]").forEach((el) => {
    el.href = `mailto:${siteConfig.email}`;
    el.addEventListener("click", () => {
      trackEvent("click_email", {
        link_location: el.dataset.trackLocation || "general"
      });
    });
  });

  document.querySelectorAll("[data-directions-link]").forEach((el) => {
    el.href = siteConfig.mapsUrl;
    el.addEventListener("click", () => {
      trackEvent("click_directions", {
        link_location: el.dataset.trackLocation || "general"
      });
    });
  });

  document.querySelectorAll("[data-social-link]").forEach((el) => {
    el.href = siteConfig.instagramUrl;
    el.addEventListener("click", () => {
      trackEvent("click_social", {
        link_location: el.dataset.trackLocation || "general"
      });
    });
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initAnalytics();
  initNavigation();
  renderServices();
  renderAboutBlocks();
  renderTestimonials();
  bindContactTracking();

  const yearEl = document.querySelector("#current-year");
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }
});
