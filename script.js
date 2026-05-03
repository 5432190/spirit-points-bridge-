const form = document.querySelector("#route-form");
const result = document.querySelector("#strategy-result");
const tierName = document.querySelector("#tier-name");
const tierReason = document.querySelector("#tier-reason");
const pointsPerTraveler = document.querySelector("#points-per-traveler");
const bridgePattern = document.querySelector("#bridge-pattern");
const quoteLink = document.querySelector("#quote-link");

const airportHints = {
  bos: ["PVD", "MHT", "BDL"],
  nyc: ["EWR", "JFK", "LGA", "PHL"],
  ewr: ["JFK", "LGA", "PHL"],
  jfk: ["EWR", "LGA", "PHL"],
  lga: ["EWR", "JFK", "PHL"],
  phl: ["EWR", "BWI", "ACY"],
  mia: ["FLL", "PBI", "RSW"],
  fll: ["MIA", "PBI", "RSW"],
  mco: ["TPA", "SFB", "JAX"],
  lax: ["BUR", "LGB", "SNA", "ONT"],
  sfo: ["OAK", "SJC", "SMF"],
  ord: ["MDW", "MKE"],
  den: ["COS", "FNL"],
  las: ["PHX", "LAX"],
  atl: ["CHA", "BHM", "CLT"],
  dfw: ["DAL", "AUS", "OKC"],
  hou: ["IAH", "AUS", "SAT"],
  iah: ["HOU", "AUS", "SAT"],
  sea: ["PDX", "BLI"],
  dtw: ["CLE", "GRR", "TOL"],
  cle: ["DTW", "PIT", "CMH"],
};

function formatDate(value) {
  if (!value) return "open dates";
  const date = new Date(`${value}T00:00:00`);
  return new Intl.DateTimeFormat("en", {
    month: "short",
    day: "numeric",
    year: "numeric",
  }).format(date);
}

function cleanRouteValue(value) {
  return value.trim().replace(/\s+/g, " ");
}

function getNearbyAirports(code) {
  return airportHints[code.toLowerCase()] || ["nearby alternate airports", "bus or rail connection points"];
}

function getRecommendedTier(pointsPerPerson, travelers, flexibility, priority) {
  const lowPoints = pointsPerPerson < 2500;
  const complexParty = travelers >= 4;
  const strictDates = flexibility === "Exact dates only";
  const highTouchPriority = priority === "Least hassle" || priority === "Best comfort";

  if (complexParty || (strictDates && highTouchPriority)) {
    return {
      name: "Concierge $79",
      reason: "Best for fixed dates, larger groups, or travelers who want a done-with-you plan while keeping every booking under their control.",
    };
  }

  if (lowPoints || strictDates || highTouchPriority) {
    return {
      name: "Bridge Plan $29",
      reason: "Recommended because the trip needs comparison across cash fares, Spirit redemptions, and alternate positioning options.",
    };
  }

  return {
    name: "Starter $9",
    reason: "A lightweight route scan should be enough to identify whether your points can cover a useful Spirit segment.",
  };
}

function getBridgePattern(from, to, flexibility, priority, pointsPerPerson) {
  const alternatesFrom = getNearbyAirports(from).slice(0, 2).join(" or ");
  const alternatesTo = getNearbyAirports(to).slice(0, 2).join(" or ");
  const spiritSegment =
    pointsPerPerson >= 5000
      ? `Use your Spirit points for the strongest-value nonstop or one-stop segment between ${from.toUpperCase()} and ${to.toUpperCase()}, when available.`
      : `Preserve your Spirit points for a short positioning leg or baggage-light one-way segment if redemption value clears cash fare value.`;
  const flexibilityNote =
    flexibility === "Exact dates only"
      ? "Because dates are fixed, compare earlier/later airport positioning on the same travel day."
      : "Use your date flexibility to test nearby low-fare days before locking hotels or ground transport.";
  const priorityNote =
    priority === "Lowest total cost"
      ? "Rank results by total door-to-door cost, including seats, bags, airport transfers, and overnight risk."
      : priority === "Shortest travel time"
        ? "Favor bridge options that avoid overnight positioning and long self-transfer windows."
        : priority === "Best comfort"
          ? "Keep self-transfers generous and price fewer, higher-quality connection points."
          : "Keep the plan simple with clear booking steps and limited self-transfer complexity.";

  return `${spiritSegment} Check cash fares from ${alternatesFrom} and arrival options near ${alternatesTo}. ${flexibilityNote} ${priorityNote}`;
}

function buildMailto(data, tier, perTraveler, pattern) {
  const subject = `Manual bridge quote: ${data.from} to ${data.to}`;
  const body = [
    "Hi Spirit Points Bridge,",
    "",
    "I would like a manual route-planning quote.",
    "",
    `From: ${data.from}`,
    `To: ${data.to}`,
    `Departure: ${formatDate(data.departure)}`,
    `Return: ${formatDate(data.returnDate)}`,
    `Spirit points balance: ${data.points}`,
    `Travelers: ${data.travelers}`,
    `Points per traveler: ${perTraveler}`,
    `Flexibility: ${data.flexibility}`,
    `Biggest priority: ${data.priority}`,
    `Recommended tier: ${tier.name}`,
    "",
    "Suggested bridge pattern:",
    pattern,
    "",
    "I understand this is route-planning help only. I will control my own airline, hotel, and ground-transport bookings.",
  ].join("\n");

  return `mailto:quotes@example.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const data = {
    from: cleanRouteValue(form.from.value),
    to: cleanRouteValue(form.to.value),
    departure: form.departure.value,
    returnDate: form.return.value,
    points: Math.max(Number(form.points.value) || 0, 0),
    travelers: Math.max(Number(form.travelers.value) || 1, 1),
    flexibility: form.flexibility.value,
    priority: form.priority.value,
  };

  const perTraveler = Math.floor(data.points / data.travelers);
  const tier = getRecommendedTier(perTraveler, data.travelers, data.flexibility, data.priority);
  const pattern = getBridgePattern(data.from, data.to, data.flexibility, data.priority, perTraveler);

  tierName.textContent = tier.name;
  tierReason.textContent = tier.reason;
  pointsPerTraveler.textContent = `${perTraveler.toLocaleString()} points`;
  bridgePattern.textContent = pattern;
  quoteLink.href = buildMailto(data, tier, perTraveler.toLocaleString(), pattern);

  result.hidden = false;
  result.classList.add("visible");
  result.scrollIntoView({ behavior: "smooth", block: "nearest" });
});
