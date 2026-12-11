import { fetchPhotographs } from "./photo-data.js";

const featuredGrid = document.querySelector("#featured-grid");
const featuredStatus = document.querySelector("#featured-status");

function createStoryCard(photo) {
  const article = document.createElement("article");
  article.className = "story-card";

  const image = document.createElement("img");
  image.src = photo.image;
  image.alt = photo.description;
  image.loading = "lazy";
  image.width = photo.width ?? 900;
  image.height = photo.height ?? 675;

  const heading = document.createElement("h3");
  heading.textContent = photo.title;

  const metadata = document.createElement("p");
  metadata.className = "photo-meta";
  metadata.textContent = `${photo.location} · ${photo.category} · ${photo.year}`;

  const description = document.createElement("p");
  description.textContent = photo.description;

  article.append(image, heading, metadata, description);
  if (photo.source && photo.photographer && photo.license && photo.licenseUrl) {
    const credit = document.createElement("p");
    credit.className = "photo-credit";

    const sourceLink = document.createElement("a");
    sourceLink.href = photo.source;
    sourceLink.target = "_blank";
    sourceLink.rel = "noopener noreferrer";
    sourceLink.textContent = `Photo: ${photo.photographer}`;

    const licenseLink = document.createElement("a");
    licenseLink.href = photo.licenseUrl;
    licenseLink.target = "_blank";
    licenseLink.rel = "noopener noreferrer";
    licenseLink.textContent = photo.license;

    credit.append(sourceLink, document.createTextNode(" · "), licenseLink);
    article.append(credit);
  }

  const galleryLink = document.createElement("a");
  galleryLink.href = "gallery.html";
  galleryLink.textContent = "Explore the photo gallery";
  article.append(galleryLink);

  return article;
}

async function loadFeaturedPhotographs() {
  try {
    const photographs = await fetchPhotographs();
    const kampalaPhotographs = photographs
      .filter((photo) => photo.location.includes("Kampala"))
      .slice(0, 3);

    featuredGrid.replaceChildren(...kampalaPhotographs.map(createStoryCard));
    featuredStatus.textContent = `${kampalaPhotographs.length} Kampala photographs featured`;
  } catch (error) {
    console.error("Unable to load featured Kampala photographs.", error);
    featuredStatus.setAttribute("role", "alert");
    featuredStatus.textContent = "Featured photographs are unavailable right now.";
  }
}

loadFeaturedPhotographs();
