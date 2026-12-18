const experienceData = {
  
  volunteering: {
    category: "INTERNATIONAL EXPERIENCE",
    title: "International Volunteering",
    meta: "Türkiye · 2026",
    media: [
      {
        type: "image",
        src: "assets/images/photo-1.jpg",
        alt: "First photograph"
    },
    {
        type: "image",
        src: "assets/images/photo-2.jpg",
        alt: "Second photograph"
    }
    ]
  },
  community: {
    category: "LEADERSHIP & VOLUNTEERING",
    title: "Student Club & Volunteering",
    meta: "University / Association · 2022–2024",
    media: [
      {
        type: "image",
        src: "assets/images/photo-4.jpg",
        alt: "Workshop photograph"
    },
    {
        type: "video",
        src: "assets/videos/podcast.mp4"
    }
    ]
  },
  projects: {
    category: "SOCIAL MEDIA & MARKETING",
    title: "Social media & marketing",
    meta: "Orbixa academy · 2026",
    media: [
      {
        type: "video",
        src: "assets/videos/orbixa.mp4"
    }
    ]
  }
};

const modal = document.querySelector("#experience-modal");
const closeModal = () => modal.close();

document.querySelectorAll(".open-modal").forEach(button => {
  button.addEventListener("click", () => {
    const item = experienceData[button.dataset.experience];
    document.querySelector("#modal-category").textContent = item.category;
    document.querySelector("#modal-title").textContent = item.title;
    document.querySelector("#modal-meta").textContent = item.meta;
    document.querySelector("#modal-description").textContent = item.description;

    const gallery = document.querySelector("#modal-gallery");
    gallery.replaceChildren();

    if (item.media.length === 0) {
      const note = document.createElement("p");
      note.className = "modal-hint";
      note.textContent = "No media added yet. Add your files and their paths in script.js.";
      gallery.append(note);
    }

    item.media.forEach(media => {
      if (media.type === "image") {
        const img = document.createElement("img");
        img.src = media.src;
        img.alt = media.alt || "Experience photograph";
        gallery.append(img);
      } else if (media.type === "video") {
        const video = document.createElement("video");
        video.src = media.src;
        video.controls = true;
        gallery.append(video);
      } else if (media.type === "link") {
        const link = document.createElement("a");
        link.href = media.href;
        link.target = "_blank";
        link.rel = "noreferrer";
        link.textContent = media.label || "Open document ↗";
        gallery.append(link);
      }
    });

    modal.showModal();
  });
});

document.querySelector(".modal-close").addEventListener("click", closeModal);
modal.addEventListener("click", event => {
  if (event.target === modal) closeModal();
});

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("show");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
});
navLinks.querySelectorAll("a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("show");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();
