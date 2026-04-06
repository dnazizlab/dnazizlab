const contentPath = "data/site-content.json";

const createCard = (title, body, subtitle = "") => {
  const card = document.createElement("article");
  card.className = "card";
  card.innerHTML = `
    <h3>${title}</h3>
    ${subtitle ? `<p><strong>${subtitle}</strong></p>` : ""}
    <p>${body}</p>
  `;
  return card;
};

const createLink = (label, href, newTab = true) => {
  const a = document.createElement("a");
  a.href = href;
  a.textContent = label;
  if (newTab) {
    a.target = "_blank";
    a.rel = "noopener noreferrer";
  }
  return a;
};

const renderSite = (data) => {
  document.getElementById("siteTitle").textContent = data.profile.name;
  document.getElementById("fullName").textContent = data.profile.fullTitle;
  document.getElementById("heroTagline").textContent = data.profile.tagline;
  document.getElementById("profileImage").src = data.profile.photo;
  document.getElementById("heroBackground").src = data.profile.backgroundImage;

  const quickFacts = document.getElementById("quickFacts");
  data.homeQuickFacts.forEach((fact) => {
    const chip = document.createElement("span");
    chip.textContent = fact;
    quickFacts.appendChild(chip);
  });

  const educationList = document.getElementById("educationList");
  data.education.forEach((item) => {
    educationList.appendChild(createCard(item.degree, item.field, item.institution));
  });

  const interestList = document.getElementById("researchInterests");
  data.researchInterests.forEach((interest) => {
    const li = document.createElement("li");
    li.textContent = interest;
    interestList.appendChild(li);
  });

  const projects = document.getElementById("researchProjects");
  data.researchProjects.forEach((project) => {
    projects.appendChild(createCard(project.title, project.description, project.period));
  });

  const publications = document.getElementById("publicationsList");
  data.publications.forEach((pub) => {
    publications.appendChild(createCard(pub.title, pub.details));
  });

  const skillsList = document.getElementById("skillsList");
  data.skills.forEach((skillGroup) => {
    const card = document.createElement("article");
    card.className = "card";
    card.innerHTML = `<h3>${skillGroup.category}</h3><p>${skillGroup.items.join(", ")}</p>`;
    skillsList.appendChild(card);
  });

  document.getElementById("contactEmail").textContent = `Email: ${data.contact.email}`;
  document.getElementById("contactPhone").textContent = `Phone: ${data.contact.phone}`;
  document.getElementById("contactLocation").textContent = `Location: ${data.contact.location}`;

  const socialLinks = document.getElementById("socialLinks");
  const footerSocial = document.getElementById("footerSocial");
  data.contact.social.forEach((item) => {
    socialLinks.appendChild(createLink(item.label, item.url));
    footerSocial.appendChild(createLink(item.label, item.url));
  });

  const mediaLinks = document.getElementById("mediaLinks");
  data.media.embeddedLinks.forEach((item) => {
    const p = document.createElement("p");
    p.appendChild(createLink(item.label, item.url));
    mediaLinks.appendChild(p);
  });

  const videoEmbeds = document.getElementById("videoEmbeds");
  data.media.youtubeEmbeds.forEach((src) => {
    const iframe = document.createElement("iframe");
    iframe.src = src;
    iframe.allow =
      "accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share";
    iframe.referrerPolicy = "strict-origin-when-cross-origin";
    iframe.allowFullscreen = true;
    videoEmbeds.appendChild(iframe);
  });

  const docs = document.getElementById("documentsList");
  data.media.documents.forEach((doc) => {
    const li = document.createElement("li");
    li.appendChild(createLink(doc.label, doc.path, false));
    docs.appendChild(li);
  });

  document.getElementById("footerAbout").textContent = data.footer.about;
  document.getElementById("footerEmail").textContent = `Email: ${data.contact.email}`;
  document.getElementById("footerPhone").textContent = `Phone: ${data.contact.phone}`;
  document.getElementById("copyrightLine").textContent =
    data.footer.copyright || `© ${new Date().getFullYear()} ${data.profile.name}. All rights reserved.`;

  const tags = document.getElementById("footerTags");
  data.footer.researchTags.forEach((tag) => {
    const span = document.createElement("span");
    span.textContent = tag;
    tags.appendChild(span);
  });
};

const setupMobileMenu = () => {
  const btn = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  btn?.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    btn.setAttribute("aria-expanded", String(!expanded));
    nav.classList.toggle("open");
  });
};

fetch(contentPath)
  .then((response) => {
    if (!response.ok) throw new Error("Failed to load site content");
    return response.json();
  })
  .then((data) => {
    renderSite(data);
    setupMobileMenu();
  })
  .catch((err) => {
    console.error(err);
    document.body.insertAdjacentHTML(
      "afterbegin",
      `<p style="padding:1rem;background:#ffe6e6;color:#6a0000;">Unable to load content file: ${contentPath}</p>`
    );
  });
