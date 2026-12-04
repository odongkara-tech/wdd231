import { attractions } from "../data/discover.mjs";

const attractionGrid = document.querySelector("#attraction-grid");
const visitMessage = document.querySelector("#visit-message");
const attributionList = document.querySelector("#photo-attributions-list");
const dialog = document.querySelector("#attraction-dialog");
const dialogTitle = document.querySelector("#attraction-dialog-title");
const dialogDetails = document.querySelector("#attraction-dialog-details");
const dialogAddress = document.querySelector("#attraction-dialog-address");
const dialogMapLink = document.querySelector("#attraction-map-link");
const closeDialogButton = document.querySelector("#close-attraction-dialog");

const buildAttractionCard = (attraction) => {
  const card = document.createElement("article");
  card.className = "attraction-card";
  card.dataset.area = attraction.area;

  const title = document.createElement("h2");
  title.textContent = attraction.name;

  const figure = document.createElement("figure");
  const image = document.createElement("img");
  image.src = attraction.image;
  image.alt = attraction.imageAlt;
  image.width = 300;
  image.height = 200;
  image.loading = "lazy";
  image.decoding = "async";
  figure.append(image);

  const address = document.createElement("address");
  address.textContent = attraction.address;

  const description = document.createElement("p");
  description.textContent = attraction.description;

  const button = document.createElement("button");
  button.className = "attraction-learn-more";
  button.type = "button";
  button.textContent = "Learn more";
  button.setAttribute("aria-haspopup", "dialog");
  button.addEventListener("click", () => {
    dialogTitle.textContent = attraction.name;
    dialogDetails.textContent = attraction.details;
    dialogAddress.textContent = attraction.address;
    dialogMapLink.href = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      `${attraction.name}, ${attraction.address}`,
    )}`;
    dialog.showModal();
  });

  card.append(title, figure, address, description, button);
  return card;
};

const buildPhotoAttribution = (attraction) => {
  const item = document.createElement("li");
  const sourceLink = document.createElement("a");
  sourceLink.href = attraction.source;
  sourceLink.target = "_blank";
  sourceLink.rel = "noopener noreferrer";
  sourceLink.textContent = attraction.name;

  const licenseLink = document.createElement("a");
  licenseLink.href = attraction.licenseUrl;
  licenseLink.target = "_blank";
  licenseLink.rel = "noopener noreferrer";
  licenseLink.textContent = attraction.license;

  item.append(
    sourceLink,
    document.createTextNode(` photo by ${attraction.photographer}; `),
    licenseLink,
    document.createTextNode("."),
  );
  return item;
};

const updateVisitMessage = () => {
  const storageKey = "kampala-discover-last-visit";
  const now = Date.now();

  try {
    const storedVisit = localStorage.getItem(storageKey);

    if (storedVisit === null) {
      visitMessage.textContent = "Welcome! Let us know if you have any questions.";
    } else {
      const previousVisit = Number(storedVisit);

      if (!Number.isFinite(previousVisit) || previousVisit <= 0) {
        throw new TypeError("The stored Chamber visit time is invalid.");
      }

      const elapsedMilliseconds = now - previousVisit;
      const millisecondsPerDay = 24 * 60 * 60 * 1000;

      if (elapsedMilliseconds >= 0 && elapsedMilliseconds < millisecondsPerDay) {
        visitMessage.textContent = "Back so soon! Awesome!";
      } else {
        const days = Math.max(1, Math.floor(elapsedMilliseconds / millisecondsPerDay));
        visitMessage.textContent = `You last visited ${days} ${
          days === 1 ? "day" : "days"
        } ago.`;
      }
    }

    localStorage.setItem(storageKey, String(now));
  } catch {
    visitMessage.textContent = "Visit history is unavailable in this browser.";
  }
};

const updateFooter = () => {
  document.querySelector("#current-year").textContent = String(new Date().getFullYear());
  const modifiedDate = new Date(document.lastModified);
  const lastModified = document.querySelector("#last-modified");
  lastModified.dateTime = modifiedDate.toISOString();
  lastModified.textContent = modifiedDate.toLocaleString();
};

attractionGrid.replaceChildren(...attractions.map(buildAttractionCard));
attributionList.replaceChildren(...attractions.map(buildPhotoAttribution));
attractionGrid.setAttribute("aria-busy", "false");

closeDialogButton.addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => {
  if (event.target === dialog) {
    dialog.close();
  }
});

updateVisitMessage();
updateFooter();
