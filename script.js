const FACTS = [
  "Honey never spoils; edible pots of honey over 3,000 years old have been found in ancient Egyptian tombs.",
  "Octopuses have three hearts and blue, copper-based blood.",
  "A day on Venus is longer than a year on Venus—it takes longer to rotate once on its axis than to orbit the Sun.",
  "Bananas are botanically berries, while strawberries are not.",
  "Sharks existed before trees—sharks appeared around 400 million years ago, while the earliest trees appeared roughly 350 million years ago.",
  "Wombat droppings are cube-shaped, which keeps them from rolling away when used to mark territory.",
  "Oxford University is older than the Aztec Empire; teaching began there around 1096, centuries before Tenochtitlan was founded in 1325.",
  "A group of flamingos is called a flamboyance.",
  "Hot water can sometimes freeze faster than cold water under certain conditions, a phenomenon known as the Mpemba effect.",
  "The Eiffel Tower grows up to about 15 centimeters taller during summer due to thermal expansion of its iron.",
  "Sea otters hold hands while sleeping so they do not drift apart in ocean currents.",
  "There are more trees on Earth than there are stars in the Milky Way galaxy.",
  "Cleopatra lived closer in time to the Moon landing than to the construction of the Great Pyramid of Giza.",
  "A bolt of lightning can heat the air around it to roughly five times the surface temperature of the Sun.",
  "Scotland's national animal is the unicorn.",
  "Cows have best friends and experience measurable stress when separated from them.",
  "Venus rotates backward compared to most planets in our solar system, so the Sun rises in the west and sets in the east.",
  "The shortest war in recorded history lasted between 38 and 45 minutes, fought between Britain and Zanzibar in 1896.",
  "Honeybees can recognize human faces.",
  "An average cumulus cloud weighs roughly 500 metric tons.",
  "Axolotls can regenerate lost limbs, parts of their spinal cord, heart tissue, and even portions of their brain.",
  "The dot over a lowercase 'i' or 'j' is called a tittle.",
  "A single teaspoon of neutron star matter would weigh billions of metric tons on Earth.",
  "Koalas have fingerprints so similar to human fingerprints that they can be difficult to tell apart even under a microscope.",
  "Nintendo was founded in 1889 as a handmade playing card company in Kyoto, Japan.",
  "Sound travels more than four times faster in water than it does in air.",
  "The Pacific Ocean is wider than the Moon's diameter.",
  "Saturn's average density is lower than that of liquid water.",
  "Tardigrades, microscopic water bears, can survive the vacuum and radiation of outer space.",
  "The word 'robot' comes from the Czech word 'robota', meaning forced labor.",
  "A hummingbird's heart can beat over 1,200 times per minute during flight.",
  "Mount Chimborazo in Ecuador has the peak farthest from the center of the Earth because the planet bulges at the equator.",
  "Glass is neither a true crystalline solid nor a slow-flowing liquid; it is an amorphous solid.",
  "Crows can remember individual human faces for years and pass warnings about them to other crows.",
  "The Moon is slowly drifting away from Earth at a rate of about 3.8 centimeters per year.",
  "Peanuts are not true nuts; they are legumes related to beans and lentils.",
  "Alaska is simultaneously the westernmost, easternmost, and northernmost U.S. state because the Aleutian Islands cross the 180th meridian.",
  "Blue whales are the largest animals ever known to have lived on Earth, larger than any known dinosaur.",
  "Butterflies taste with sensors located on their feet.",
  "The inventor of the Pringles can, Fredric Baur, had part of his ashes buried in one."
];

const factElement = document.getElementById("fact");
const buttonElement = document.getElementById("fact-btn");

let deck = [];
let lastFact = "";
let transitionTimer = null;

function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function getNextFact() {
  if (deck.length === 0) {
    deck = shuffle(FACTS);
    if (deck[deck.length - 1] === lastFact && deck.length > 1) {
      const swapIndex = Math.floor(Math.random() * (deck.length - 1));
      [deck[deck.length - 1], deck[swapIndex]] = [deck[swapIndex], deck[deck.length - 1]];
    }
  }
  lastFact = deck.pop();
  return lastFact;
}

function showFact(animate = true) {
  const nextFact = getNextFact();

  if (!animate) {
    factElement.textContent = nextFact;
    return;
  }

  clearTimeout(transitionTimer);
  factElement.classList.add("is-changing");

  transitionTimer = setTimeout(() => {
    factElement.textContent = nextFact;
    factElement.classList.remove("is-changing");
  }, 160);
}

buttonElement.addEventListener("click", () => showFact(true));

showFact(false);
