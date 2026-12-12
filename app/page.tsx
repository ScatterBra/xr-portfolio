import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import ProjectSection from "@/components/ProjectSection";
import ProjectDetails from "@/components/ProjectDetails";
import ProjectMeta from "@/components/ProjectMeta";
import ResumeSection from "@/components/ResumeSection";

// itch.io pages for the integrated builds: paste each link here once the page is up
const ITCH = {
  mp1: "",
  mp2: "",
  op: "",
};

const GITHUB = {
  mp1: "https://github.com/ScatterBra/CS-417-Group-5",
  mp2: "https://github.com/ScatterBra/CS_417_Team10",
  op: "https://github.com/ScatterBra/cs417-final",
};

export default function Page() {
  return (
    <main id="main-page">
      <Navbar />
      <HeroSection />

      {/* MP1 */}
      <ProjectSection
        id="project-section"
        title="MP1 · Escape House"
        description="Put everything back where it belongs, and the door will open."
        videoSrc="/media/mp1_bg.mp4"
        blur={4}
        details={
          <ProjectDetails
            header={
              <ProjectMeta
                course="CS 417 Virtual Reality · Mini Project 1 · Meta Quest"
                team={["Alleline (Rundong) He", "Hansen Zheng", "Wyatt Walsh", "Aster Yu", "Lucas Zhu"]}
                role="Designer and developer of the Office escape room; hallway and room travel integration"
                links={[
                  { label: "Play on itch.io", href: ITCH.mp1 },
                  { label: "GitHub", href: GITHUB.mp1 },
                ]}
                genre={["Escape Room", "Puzzle", "Exploration", "First-Person", "VR"]}
                themes={["Mystery", "Atmospheric"]}
              />
            }
            paragraphs={[
              { heading: "The game" },
              "A VR escape house. The player starts in a shared hallway and walks through its doors into rooms that each teammate built: an office, a lab, a bedroom, a bathroom, a control room and more. Every room is its own puzzle. Solving it opens the way back to the hallway, and collectibles found along the way add to a score that follows the headset.",
              "The team shared one player rig with near-far grabbing, smooth turning and a score display, so every room plays with the same hands and the same rules.",
              { heading: "My part: the Office" },
              {
                text: "It is 22:41 and the badge reader is down. The office door stays shut until three things left on the middle desk go back where they belong: the coffee mug, the file folder and the phone handset.",
                images: [{ src: "/media/mp1_5.jpg", caption: "The office at night. The only way out is the yellow-framed door." }],
              },
              {
                text: "Grab signifiers. Every object the player can pick up, and nothing else in the room, breathes with the same warm amber glow and carries a thin blue outline. A whiteboard by the door states the rule once: amber glow means you can pick it up. The glow switches off the moment a key reaches its lock, so it always means “this one is still yours to move.”",
                images: [
                  [
                    { src: "/media/mp1_15.jpg", caption: "The handset glows and is outlined while it is still loose." },
                    { src: "/media/mp1_30.jpg", caption: "All three keys start on the centre desk with real physics." },
                  ],
                ],
              },
              {
                text: "Locks that look like their key. Each lock holds a translucent blue ghost of exactly the object that belongs there, in its final pose: the mug on the drip tray, the folder in the open drawer, the handset in its cradle. A lock accepts only its own key, through an XR select filter on both the socket and the key, so if something looks like it fits, it fits.",
                images: [{ src: "/media/mp1_45.jpg", caption: "The filing cabinet: shape plus category, the second of three locks." }],
              },
              "Escape signifiers and eased feedback. Three red lights sit above the door, one per lock, laid out the way the stations sit around the player. Solving a lock eases its station lamp and its door light from red to green together, the ghost fades out, and the third lock slides the door open. Every state change runs through one ease-in-out helper instead of snapping.",
              "I also tuned prop masses and hover highlights, and fixed scene travel so the game starts in the hallway and every room returns to it.",
              { heading: "Skills" },
              "Interaction design (signifiers, affordances, mappings) · Unity XR Interaction Toolkit sockets and select filters · tech art (emissive pulse, ghost material, outline shell) · animation easing · level design · scene integration with Git.",
            ]}
          />
        }
      />

      {/* MP2 */}
      <ProjectSection
        id="project-2-section"
        title="MP2 · Deadzone Outpost"
        description="Keep the lights on. Hold the outpost."
        videoSrc="/media/mp2_bg.mp4"
        blur={4}
        details={
          <ProjectDetails
            header={
              <ProjectMeta
                course="CS 417 Virtual Reality · Mini Project 2 (A + B) · Meta Quest"
                team={["Alleline (Rundong) He", "Daryl Okeke", "Felix Romero", "Suhaas Kowthalam Jois"]}
                role="Designer and developer of the Power Station; Power-to-Defense link"
                links={[
                  { label: "Play on itch.io", href: ITCH.mp2 },
                  { label: "GitHub", href: GITHUB.mp2 },
                ]}
                genre={["Base Building", "Resource Management", "Crafting", "Tower Defense", "Simulation", "VR"]}
                themes={["Post-apocalyptic", "Zombies", "Survival"]}
              />
            }
            paragraphs={[
              { heading: "The game" },
              "A post-apocalyptic outpost under siege. Four stations keep it alive: a Power Station, a Scrapyard Workshop, a Clinic and the Defense Yard, where the player holds the outpost against waves of infected with sentries, barricades and shock traps. Each station is a small simulation of its own, and what it produces is carried by hand to the next one.",
              { heading: "My part: the Power Station" },
              {
                text: "A dark, burnt-out power room. The player gathers scrap, crude oil and coal, builds generators, belts and a battery bank on a grid from a wrist menu, and brings the station back to life until a Charged Cell pops out of the charger.",
                images: [
                  [
                    { src: "/media/mp2_70.jpg", caption: "The battery bank and the burnt-out floodlight at the start." },
                    { src: "/media/mp2_140.jpg", caption: "The wrist menu: resources on top, buildable pieces below." },
                  ],
                ],
              },
              {
                text: "A small economy. Oil barrels are drawn with the trigger, crates are smashed with a wrench for coal, and copper wire and glass arrive by delivery chute. The player lays conveyor belts to carry them to a receiving bin. Generators charge the battery bank, which powers the eight cells around it, including the floodlight and the cell charger.",
                images: [
                  [
                    { src: "/media/mp2_220.jpg", caption: "Grid placement with a green or red preview." },
                    { src: "/media/mp2_260.jpg", caption: "Player-built belts carry cargo from the chute." },
                  ],
                ],
              },
              {
                text: "Crafting and goals. The workbench turns resources into refined oil, fuses, batteries and light bulbs. A battery goes into the cell charger, and the floodlight bulb has to be replaced when it burns out.",
                images: [
                  [
                    { src: "/media/mp2_340.jpg", caption: "Workbench recipes, picked with the ray." },
                    { src: "/media/mp2_380.jpg", caption: "The cell charger at work." },
                  ],
                ],
              },
              "Progression (MP2B). I split the station into five thresholds, from “light the floodlight” to “station complete.” Each one opens with a reveal card, and the wrist menu always shows the next goal. Wrong actions get specific error feedback instead of silent failure. In the shared scene, an area gate hands the lights and controls back to the other stations when the player walks away, and a cell dock at the Defense Yard turns the Charged Cell into overcharged shock traps that recharge in 4 s instead of 7 s.",
              { heading: "Skills" },
              "Systems and simulation design (resources, power network, logistics) · progression and onboarding design · VR UI (wrist menu, world-space labels) · grid building · cross-team integration through a documented hand-off API · code review on GitHub pull requests.",
            ]}
          />
        }
      />

      {/* OP */}
      <ProjectSection
        id="project-3-section"
        title="OP · Concrete Heart"
        description="Build homes for people, one client at a time."
        videoSrc="/media/op_bg.mp4"
        blur={4}
        details={
          <ProjectDetails
            header={
              <ProjectMeta
                course="CS 417 Virtual Reality · Open Project · Meta Quest 3"
                team={["Alleline (Rundong) He", "Li Ziyang", "Zonglin Wu", "Keliang Zhu"]}
                role="Project lead; core building system, tutorial, tour mode and the VR port"
                links={[
                  { label: "Play on itch.io", href: ITCH.op },
                  { label: "GitHub", href: GITHUB.op },
                ]}
                genre={["Building", "Simulation", "Design & Illustration", "Puzzle", "VR"]}
                themes={["Cozy", "Relaxing", "Wholesome", "Family Friendly", "Cute"]}
              />
            }
            paragraphs={[
              { heading: "The game" },
              "You are an architect. Each client brings a brief, a budget and a story: newlyweds who want one bright floor, a family that needs the kitchen next to the dining room, a grandmother who can't climb stairs. You build the house as a scale model on a table, walk through it at full size, then hand over the keys. The client tours the house, reacts room by room, and leaves a report with a D to S rank and up to three stars.",
              "The team built eight story jobs, a live client brief and evaluation, furniture lessons and career rewards on top of one shared building system.",
              { heading: "My part" },
              {
                text: "The building system. I started the project and wrote its core: a grid plot with walls, floors, doors, windows, stairs, roofs, pillars and balconies, plus materials, inspect mode, undo and reset. Every placement lands with a bounce, a dust puff and a wooden thunk, and a toon shader keeps the model readable from any angle.",
                images: [{ src: "/media/op_2.jpg", caption: "The tool palette on the tabletop model." }],
              },
              {
                text: "Onboarding and flow. A tutorial that teaches one control at a time, one-time pop-ups, a level select page, a tour mode that glides the camera through the finished house at constant speed, achievements, notifications and the main menu.",
                images: [
                  [
                    { src: "/media/op_200.jpg", caption: "The live client brief marks what is met and what is missing." },
                    { src: "/media/op_400.jpg", caption: "Handing the house over to the client." },
                  ],
                ],
              },
              {
                text: "The VR port. In the headset, the house is built as a miniature at waist height, then the player shrinks to 1:1 and walks through the door they just placed. I split the desktop UI into a wrist menu, a floating tool palette and a client brief opened from the left stick, made the panels step aside while furniture is being placed, and added door opening and controller pointing for every menu.",
                images: [
                  [
                    { src: "/media/op_120.jpg", caption: "Placing furniture from the palette." },
                    { src: "/media/op_240.jpg", caption: "The furniture catalog in VR." },
                  ],
                  { src: "/media/op_360.jpg", caption: "A finished house, ready for its client." },
                ],
              },
              { heading: "Skills" },
              "Systems design · UI/UX for desktop and VR · VR ergonomics (tabletop scale, hand-split menus) · tech art (toon shader, particles, procedural sound) · camera and tour design · project lead and integration across four contributors · AI-assisted production (code, textures, 3D models).",
            ]}
          />
        }
      />

      <ResumeSection />
    </main>
  );
}
