import Bold from "../components/typography/Bold";

// a small utility function
export const parseBold = function (text) {
  return text
    .split(/\*\*(.*?)\*\*/g)
    .map((part, i) => (i % 2 === 1 ? <Bold key={i}>{part}</Bold> : part));
};

export const formatDate = function (ISOString) {
  const date = new Date(ISOString);
  const formattedDate = date.toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return formattedDate;
};

export const capitalize = function (word) {
  return word.slice(0, 1).toUpperCase() + word.slice(1).toLowerCase();
};

export const verifyPRZipcode = function (zipcode) {
  const prZipRegex = /^(00[67]\d{2}|009\d{2})(?:-\d{4})?$/;

  return prZipRegex.test(zipcode);
};

const PRESETS = {
  tiny: { width: 350, quality: "q_auto:low" }, // aim: ~50 KB
  small: { width: 800, quality: "q_auto:eco" }, // aim: ~100 KB
  medium: { width: 1200, quality: "q_auto:good" },
};

export function optimize(url, preset = "small") {
  if (!url?.includes("/upload/")) return url;

  const { width, quality } = PRESETS[preset] ?? PRESETS.small;

  return url.replace(
    "/upload/",
    `/upload/f_auto,${quality},c_limit,w_${width}/`,
  );
}

export function preloadImages(srcs, timeout = 4000) {
  const loads = srcs.map(
    (src) =>
      new Promise((resolve) => {
        const img = new Image();
        img.src = src;
        // decode() waits until the image is ready to paint, not just downloaded
        if (img.decode) img.decode().then(resolve, resolve);
        else {
          img.onload = resolve;
          img.onerror = resolve;
        }
      }),
  );

  // Don't wait forever on a bad connection
  let timer;
  const timeoutPromise = new Promise((resolve) => {
    timer = setTimeout(resolve, timeout);
  });

  return Promise.race([Promise.all(loads), timeoutPromise]).finally(() =>
    clearTimeout(timer),
  );
}
