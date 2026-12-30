import type { PageContent } from "./types";
import screenRedSeats from "../assets/photos/cinema-screen-red-seats.webp";
import projector from "../assets/photos/cinema-projector.webp";
import privateTheatre from "../assets/photos/private-theatre.webp";
import screen from "../assets/photos/cinema-screen.webp";

/**
 * The page's content, used while no Sanity project is set (SANITY_PROJECT_ID unset).
 * The photos are the same pictures as the 3D site's tunnel cards.
 *
 * Writing rules: plain headings, one fact per sentence, real names and places, no slogans,
 * no "X, not Y", no short punchy fragments, and clients' words kept as they wrote them.
 */
export const pageContent: PageContent = {
  heading: "Cinema and home theatre equipment across India",
  intro:
    "New Wings Solutions supplies and fits cinema equipment across India. " +
    "We work with cinema owners on new halls and upgrades, and with families who want a theatre at home. " +
    "Our office is in Mugalivakkam, Chennai.",
  heroPhoto: {
    kind: "local",
    src: screenRedSeats,
    alt: "A large Galalite cinema screen above rows of red seats",
    caption: "Galalite cinema screen",
  },
  services: [
    {
      name: "Home theatre",
      text: "We set up home theatres in Chennai, Bangalore, Andhra and Kerala: the projector, screen, sound, seats and acoustic treatment. We look at the room before suggesting anything, because the screen size, the projector and where the speakers go all depend on it.",
    },
    {
      name: "Private theatre",
      text: "Private and mini theatres for homes, clubs and offices. We plan the acoustics along with the interior, so the room doesn’t echo.",
    },
    {
      name: "Commercial cinema",
      text: "New single-screen theatres, or upgrades to a hall that’s already running, from Chennai to Kerala. You can change one part at a time if that suits the budget.",
    },
    {
      name: "Screens and 3D",
      text: "We’re an official Galalite projector screen dealer in Chennai. Silver screens for 3D and white screens for 2D, made to the size of your wall and sent to Bangalore, Andhra, Kerala and all over India. The price depends on the size and type of screen, so send us your wall width for a quote. We also supply 3D systems and glasses.",
    },
    {
      name: "Projectors",
      text: "4K and laser projectors for cinemas and home theatres, with lamps and spares. The price depends mostly on how bright the projector has to be for your screen. Sree Padman Theatre in Kerala needed a 4K Sony at short notice, and we delivered it in two days.",
    },
    {
      name: "Sound",
      text: "Speakers, amplifiers and processors, chosen for the size and shape of the room.",
    },
    {
      name: "Seating",
      text: "Recliners and cinema chairs. We help plan the rows and steps so every seat sees the whole screen.",
    },
    {
      name: "Interiors and acoustics",
      text: "Home theatre interior design: wall panels, acoustic panels, ceilings, carpet and lighting. In a theatre the interior affects the sound, so we plan the two together.",
    },
  ],
  projects: [
    {
      title: "Sree Padman Theatre",
      place: "Kerala",
      kind: "Commercial cinema",
      fitted: ["Sony 4K projector", "Setup"],
      note: "They asked for a 4K projector at the last minute. We delivered it in two days and helped set it up for a big new release.",
      photo: {
        kind: "local",
        src: projector,
        alt: "A cinema projector on a test stand, with its cables connected",
      },
    },
    {
      title: "Cinebinge Private Theatre",
      place: "Bangalore",
      kind: "Private theatre",
      fitted: ["Interior design", "Acoustic treatment"],
      note: "Interior design for a small private theatre. The client wanted it planned early so the room wouldn’t echo.",
      photo: {
        kind: "local",
        src: privateTheatre,
        alt: "A private theatre with panelled walls, a large screen, tall speakers and a wide sofa",
      },
    },
    {
      title: "Jothi Cinema",
      place: "Chennai",
      kind: "Commercial cinema",
      fitted: ["Galalite silver screen", "3D glasses"],
      note: "A new silver screen and 3D glasses, delivered on the date we gave.",
      photo: {
        kind: "local",
        src: screen,
        alt: "A wide curved cinema screen seen from behind the seats",
      },
    },
  ],
  // The clients' own words. Only obvious spelling and capitals are fixed.
  testimonials: [
    {
      name: "Sundar",
      place: "Jothi Cinema, Chennai",
      quote:
        "We bought silver screen and 3D glasses from New Wings Solutions. They gave best quality, especially the screen was very good, it’s Galalite brand, and on time delivery. Planning to do more business with them. I’ll recommend them for sure!",
    },
    {
      name: "Sam",
      place: "Cinebinge Private Theatre, Bangalore",
      quote:
        "I went to New Wings Solutions for mini private theatre interior design. Their team is more creative and they have good technical knowledge to avoid echo. The pre-planning and on-time delivery is the best thing from them.",
    },
    {
      name: "Roshan",
      place: "Sree Padman Theatre, Kerala",
      quote:
        "Sree Padman Theatre bought a 4K Sony projector from them. We requested that projector at the last minute, and within two days they delivered as they promised. We ran a big new movie on that projector and they helped to set it up. Thank you!",
    },
  ],
  faqs: [
    {
      question: "Do you only sell equipment, or do you fit it too?",
      answer:
        "Both. Some clients buy one item from us, like a screen or a projector. Others give us the whole room, from the interior to the sound.",
    },
    {
      question: "How much does a home theatre setup cost?",
      answer:
        "It depends on the room size, the screen, how many seats you want and how much interior work is needed. A separate theatre room costs more than a living-room setup, mostly because of the projector, the screen, the acoustic work and the seats. Send us the room size and a rough budget and we’ll tell you what fits.",
    },
    {
      question: "How much does it cost to build a theatre in Tamil Nadu or Kerala?",
      answer:
        "The equipment and interior cost depends on the number of seats, the width of the screen, the projector, the sound system and how much interior work the hall needs. The land and the building are a separate cost. If your hall is already running, changing one part, like the screen or the projector, costs much less than fitting out a new one. Send us the hall size and the number of seats and we’ll quote for the equipment and the interior.",
    },
    {
      question: "Do you work with old single-screen cinemas?",
      answer:
        "Yes. Jothi Cinema in Chennai came to us for a new screen and 3D glasses, and Sree Padman Theatre in Kerala for a 4K projector. You can upgrade one part at a time.",
    },
    {
      question: "Do you visit the site before quoting?",
      answer:
        "For a full room, yes, we’d rather see the space first. For equipment only, photos and measurements are usually enough.",
    },
    {
      question: "Are you an official Galalite screen dealer in Chennai?",
      answer:
        "Yes, New Wings Solutions is an official Galalite screen dealer in Chennai. We supply and fit Galalite screens in Chennai, Bangalore, Andhra and Kerala, and send them to cinemas all over India. Silver screens if you’ll show 3D, white screens for 2D only. We’ll help you choose the size and gain for your hall. If you already have a model in mind, such as Prism 3D or Mirage XDL, tell us and we’ll quote for it.",
    },
    {
      question: "Where is your office?",
      answer:
        "Our office is at 30, Sundaravadivel Nagar, Ramakrishna Nagar Extension, Mugalivakkam, Chennai 600125. We go to the site for jobs in Chennai, Bangalore, Andhra and Kerala, and send screens and equipment all over India.",
    },
  ],
  // The key words come first: Google cuts titles at about 60 characters. The name shows beside it as the site name.
  seoTitle: "Home Theatre & Cinema Installation in Chennai, Bangalore",
  seoDescription:
    "Official Galalite dealer in Chennai. Home theatre setup, private theatres, cinema screens, projectors, sound and seats. Bangalore, Andhra, Kerala, all over India.",
  business: {
    name: "New Wings Solutions",
    phone: "+91 94445 46390", // also the WhatsApp number
    whatsapp: "919444546390",
    email: "newwingssales@gmail.com",
    address: {
      street: "30, Sundaravadivel Nagar, Ramakrishna Nagar Extension, Mugalivakkam",
      city: "Chennai",
      state: "Tamil Nadu",
      postcode: "600125",
    },
    areas: ["Chennai", "Bangalore", "Andhra", "Kerala"], // Jobs also come from all over India.
    gstin: "33ALJPM9793J1ZD",
  },
};
