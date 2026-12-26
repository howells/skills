import greenRidge from "./images/green-ridge.jpg";
import highPeaks from "./images/high-peaks.jpg";
import larchPath from "./images/larch-path.jpg";
import logo from "./images/logo.svg";
import walker from "./images/walker.jpg";

export const brand = { name: "Cairn", logo, email: "hello@cairn.example", phone: "+44 1539 496 0144", founded: 2014 };

/** A walker with a rucksack looking down a valley at dawn. 2000 by 1250. */
export const mainPhoto = { src: walker, width: 2000, height: 1250 };

/** Photos are at least 1600 pixels wide, landscape. Prices are per person, sharing a room, and include everything in `included`. */
export const trips = [
  { slug: "larch-path", name: "The Larch Path", country: "Austria", days: 5, kmPerDay: 11, climbPerDay: 450, priceGbp: 640, season: "June to October", photo: larchPath, about: "Forest tracks between farm inns. Good for a first trip." },
  { slug: "green-ridge", name: "The Green Ridge", country: "Slovakia", days: 7, kmPerDay: 15, climbPerDay: 800, priceGbp: 890, season: "June to September", photo: greenRidge, about: "A grassy ridge walked end to end, with a hut every night." },
  { slug: "high-peaks", name: "The High Peaks", country: "Poland and Slovakia", days: 9, kmPerDay: 17, climbPerDay: 1250, priceGbp: 1240, season: "July to September", photo: highPeaks, about: "Rocky passes with chains in places. For people used to long mountain days." },
];

/** Most people book the Green Ridge. */
export const mostBooked = "green-ridge";

export const included = [
  "Every hut and inn booked, with breakfast and dinner",
  "Bags moved each day, so you carry only a day pack",
  "The route on your phone, working without signal",
  "A paper map and notes for each day",
  "Someone to ring, day or night, who knows the route",
];

export const facts = {
  walkersLastYear: 3180,
  cameBack: "41% of last year's walkers had been with us before",
  weather: "If a pass is closed by snow or storms, we rebook your huts along a lower route at no cost.",
  deposit: "20% to book. The rest is due six weeks before you leave.",
  cancelling: "Full refund up to eight weeks before you leave, half up to four weeks.",
};

export const quotes = [
  { name: "Marguerite Osei", trip: "The Green Ridge, July 2026", text: "Snow shut the pass on day four. By the time I'd finished breakfast they had moved us to a valley inn and sent the new route." },
  { name: "Tom Hallworth", trip: "The Larch Path, September 2025", text: "I'm 71 and hadn't walked abroad before. My bag was in the room every afternoon and the dinners were enormous." },
];
