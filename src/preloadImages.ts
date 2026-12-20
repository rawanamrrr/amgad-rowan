// Start downloading every picture on the site as soon as the link is opened,
// so nothing pops in late while guests scroll (the footer's venue photo is a
// CSS background, which browsers otherwise only fetch when it's reached).
import introPoster from "@/assets/intro-poster.jpg";
import heroPoster from "@/assets/hero-poster.jpg";
import monogram from "@/assets/monogram-ar.png";
import couplePhoto from "@/assets/rsvp-couple-photo.jpg";
import champagne from "@/assets/champagne.png";
import haramlekSketch from "@/assets/haramlek-sketch.png";
import flower from "@/assets/flower.png";
import venue from "@/assets/venue.jpg";
import dressCode from "@/assets/dress-code-illustration.png";
import bus from "@/assets/bus-illustration.png";
import rings from "@/assets/rings-illustration.png";

// In the order guests see them.
const IMAGES = [
  introPoster,
  heroPoster,
  monogram,
  couplePhoto,
  champagne,
  haramlekSketch,
  flower,
  dressCode,
  bus,
  venue,
  rings,
];

// Kept referenced so the browser doesn't drop them before they're used.
const preloaded: HTMLImageElement[] = [];

export const preloadImages = () => {
  for (const src of IMAGES) {
    const img = new Image();
    img.decoding = "async";
    img.src = src;
    img.decode?.().catch(() => {});
    preloaded.push(img);
  }
};
