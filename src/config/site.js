export const WHATSAPP_NUMBER = "919266434751";
export const CONTACT_EMAIL = "vidmemedia@gmail.com";

export const waLink = (message = "Hi VIDME Media, I would like to know more about your services.") =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

export const NAV_LINKS = [
  { label: "Home", path: "/" },
  { label: "About", path: "/about" },
  { label: "Services", path: "/services" },
  { label: "Portfolio", path: "/portfolio" },
  { label: "Contact", path: "/contact" },
];

export const SOCIAL_LINKS = {
  instagram: "https://www.instagram.com/vidmemedia",
  facebook: "https://www.facebook.com/vidmemedia",
  x: "https://x.com/vidmemedia",
  linkedin: "#",
    youtube: "https://www.youtube.com/@Vidmemedia",
};

export const ADDRESS = "Sector 8, Noida, Uttar Pradesh";