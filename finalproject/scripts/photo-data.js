export async function fetchPhotographs() {
  const response = await fetch(new URL("../data/photographs.json", import.meta.url));
  if (!response.ok) {
    throw new Error(`Photo data failed with status ${response.status}`);
  }

  const photographs = await response.json();
  if (!Array.isArray(photographs) || photographs.length < 15) {
    throw new TypeError("The photo collection must contain at least 15 photographs.");
  }

  return photographs;
}
