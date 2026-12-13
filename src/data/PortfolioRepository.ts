import { ImageLibrary } from "./ImageLibrary";
import { imageCatalog } from "./imageCatalog";
import type { ImageAsset } from "../models/ImageAsset";
import { Milestone, ToolGroup } from "../models/Milestone";
import { Profile } from "../models/Profile";
import { CommunityInsights, Project, Scheme } from "../models/Project";
import { DeansListRecord, Honor, Semester, type SourceLink } from "../models/Recognition";
import type { ExploreCard, NavItem, RoutePath } from "../models/Route";
import { Stat } from "../models/Stat";

const SDSU_PROJECT_PAGE = "https://www.sdstate.edu/school-design/thunder-hill-speedway-project";
const SDSU_PROPOSAL_PDF =
  "https://www.sdstate.edu/sites/default/files/file-archive/2026-06/PBPN_Thunder%20Hill%20Speedway%20Project_03-24-2026.pdf";
const DEANS_LIST_QUERY = "?name=Anderson&hometown=Belle%20Fourche";
const BEACON_STATE_LDE =
  "https://www.bellefourchebeacon.com/2023/12/belle-fourche-ffa-represents-at-state-leadership-development-events/";
const BEACON_RUSHMORE =
  "https://www.bellefourchebeacon.com/2023/10/25/belle-fourche-ffa-hosts-annual-rushmore-leadership-retreat/";
const BEACON_HONOR_ROLL_2024 = "https://bellefourchebeacon.com/2024/01/24/belle-fourche-honor-roll";
const BEACON_HONOR_ROLL_2023 = "https://www.bellefourchebeacon.com/wp-content/uploads/2023/06/25-BF-Beacon-06-28-23.pdf";
const BEACON_HONOR_ROLL_2022 = "https://www.bellefourchebeacon.com/wp-content/uploads/2022/03/10-BF-Beacon-22-03-09.pdf";

export class PortfolioRepository {
  private static current: PortfolioRepository | null = null;

  readonly profile: Profile;
  readonly stats: Stat[];
  readonly focusAreas: string[];
  readonly heroSlides: ImageAsset[];
  readonly project: Project;
  readonly deansList: DeansListRecord;
  readonly honors: Honor[];
  readonly milestones: Milestone[];
  readonly toolkit: ToolGroup[];
  readonly navigation: NavItem[];
  readonly snapshots: ImageAsset[];
  readonly artwork: ImageAsset[];
  readonly exploreCards: ExploreCard[];
  readonly portraitImage: ImageAsset;

  private readonly images: ImageLibrary;

  private constructor() {
    this.images = new ImageLibrary(imageCatalog);
    this.profile = this.createProfile();
    this.portraitImage = this.images.get("portrait");
    this.stats = this.createStats();
    this.focusAreas = [
      "Community Visioning",
      "Landscape Architecture",
      "Master Planning",
      "Hand Sketching",
      "Graphite Drawing",
      "Native Prairie",
      "Pollinator Gardens",
      "Phytoremediation",
      "Ecological Tourism",
      "Agricultural Heritage",
    ];
    this.heroSlides = this.images.many(["eco-gateway", "rustic-entry", "eco-birding", "rustic-steward", "sports-bike"]);
    this.artwork = this.images.many(["toys-and-wine", "field-sketching"]);
    this.snapshots = this.images.many([
      "pollinator-bioblitz",
      "toys-and-wine",
      "field-sketching",
      "asla-2026",
      "sustainability-club",
    ]);
    this.project = this.createProject();
    this.deansList = this.createDeansList();
    this.honors = this.createHonors();
    this.milestones = this.createMilestones();
    this.toolkit = this.createToolkit();
    this.navigation = [
      { path: "/", label: "Home", title: "Alexis Anderson | Landscape Architecture" },
      { path: "/about", label: "About me", title: "About me | Alexis Anderson" },
      { path: "/work", label: "Work", title: "Work | Alexis Anderson" },
      { path: "/gallery", label: "Gallery", title: "Gallery | Alexis Anderson" },
      { path: "/recognition", label: "Recognition", title: "Recognition | Alexis Anderson" },
      { path: "/journey", label: "Journey", title: "Journey | Alexis Anderson" },
      { path: "/contact", label: "Contact", title: "Contact | Alexis Anderson" },
    ];
    this.exploreCards = [
      {
        path: "/about",
        label: "About me",
        title: "Rooted in the prairie",
        text: "Who I am, where I come from and what drives my work.",
        image: this.portraitImage,
      },
      {
        path: "/work",
        label: "Work",
        title: "Thunder Hill Speedway",
        text: "Community visioning with the Prairie Band Potawatomi Nation.",
        image: this.images.get("rustic-greenhouses"),
      },
      {
        path: "/gallery",
        label: "Gallery",
        title: "Drawn by hand",
        text: "Perspectives, master plans and my own art.",
        image: this.images.get("eco-gateway"),
      },
      {
        path: "/recognition",
        label: "Recognition",
        title: "Honors & awards",
        text: "Dean's List, an art competition and FFA results.",
        image: this.images.get("toys-and-wine"),
      },
    ];
  }

  static get instance(): PortfolioRepository {
    if (!PortfolioRepository.current) {
      PortfolioRepository.current = new PortfolioRepository();
    }
    return PortfolioRepository.current;
  }

  get galleryImages(): ImageAsset[] {
    return [...this.project.gallery, ...this.artwork];
  }

  pageTitle(path: RoutePath): string {
    return this.navigation.find((item) => item.path === path)?.title ?? this.navigation[0].title;
  }

  private deansListUrl(term: string): string {
    return `https://www.sdstate.edu/academics/deans-list/${term}-deans-list${DEANS_LIST_QUERY}`;
  }

  private createProfile(): Profile {
    return new Profile({
      firstName: "Alexis",
      lastName: "Anderson",
      role: "Landscape Architecture Student",
      school: "South Dakota State University",
      schoolShort: "SDSU",
      department: "School of Design",
      college: "College of Arts, Humanities & Social Sciences",
      degree: "Bachelor of Landscape Architecture",
      degreeShort: "BLA",
      enrolled: "Fall 2024",
      campus: { city: "Brookings", state: "South Dakota" },
      hometown: { city: "Belle Fourche", state: "South Dakota" },
      tagline: "Designing landscapes that listen.",
      intro:
        "I'm a landscape architecture student at South Dakota State University, translating community voices, ecology and agricultural heritage into places where people gather, learn and grow.",
      bio: [
        "Hi, I'm Alexis, a landscape architecture student at South Dakota State University's School of Design, from Belle Fourche in the northern Black Hills. I learned to plan, write and pitch ideas on my high school FFA agricultural communications team, and I've made the Dean's List every semester at SDSU since fall 2024.",
        "On the Thunder Hill Speedway project with the Prairie Band Potawatomi Nation, our 11-student team listened first, then turned community ideas into hand-drawn sketches and master plans. Outside the studio I draw in graphite (my piece \"Toys and Wine\" was recognized in SDSU's juried art competition), and in 2026 I headed to ASLA in Los Angeles and pitched in at Sustainability Club and pollinator events around Brookings.",
      ],
      portrait: "alexis/portrait.webp",
      contact: {
        email: "",
        linkedin: "",
        instagram: "",
        resume: "",
      },
    });
  }

  private createStats(): Stat[] {
    return [
      new Stat({ value: 4, label: "Consecutive Dean's List semesters", detail: "Fall 2024 to Spring 2026" }),
      new Stat({ value: 11, label: "Students on my interdisciplinary team", detail: "Thunder Hill Speedway visioning" }),
      new Stat({ value: 3, label: "Visioning schemes developed by my team", detail: "Rustic · Sports & Housing · Eco-tourism" }),
    ];
  }

  private createProject(): Project {
    const image = (id: string) => this.images.get(id);
    const schemes = [
      new Scheme({
        id: "rustic",
        title: "Rustic Event Center",
        tagline: "Agricultural tourism",
        color: "#1f6b66",
        summary:
          "Programming for rental spaces, education and camping. Visitors learn about the land, the relationships among plants, animals and people, and the ways a community can support new growth.",
        features: [
          "Arrival among a Three Sisters planting of corn, beans and squash",
          "A display greenhouse and utility shed supporting the gardens",
          "Trails linking agricultural areas to cabins around enlarged ponds",
          "A regraded racetrack bowl opening onto a complex of rustic buildings",
          "Interactive paddocks for sheep, goats, ponies and donkeys",
          "Grazing hillsides, an evergreen privacy screen and an orchard backdrop",
        ],
        plan: image("rustic-master-plan"),
        views: this.images.many([
          "rustic-entry",
          "rustic-greenhouses",
          "rustic-barn",
          "rustic-hall",
          "rustic-pasture",
          "rustic-steward",
          "rustic-parking",
          "rustic-cabins",
          "rustic-pond",
          "rustic-trails",
          "rustic-staff-cabins",
          "rustic-service",
        ]),
        hotspots: [
          { label: "Interpretive trails", x: 14.6, y: 43.7, imageId: "rustic-trails" },
          { label: "Greenhouse & ag fields", x: 31.5, y: 33.5, imageId: "rustic-steward" },
          { label: "Parking & Three Sisters", x: 41.4, y: 29, imageId: "rustic-parking" },
          { label: "Cabins & fire pits", x: 39, y: 58, imageId: "rustic-cabins" },
          { label: "Animal pasture & enclosure", x: 66, y: 34, imageId: "rustic-pasture" },
          { label: "Greenhouses", x: 62.5, y: 45, imageId: "rustic-greenhouses" },
          { label: "Event center & orchard", x: 65, y: 55, imageId: "rustic-barn" },
          { label: "Service entry & evergreen screen", x: 71.5, y: 62, imageId: "rustic-service" },
          { label: "Steward housing", x: 87, y: 47, imageId: "rustic-staff-cabins" },
        ],
      }),
      new Scheme({
        id: "sports",
        title: "Sports & Housing",
        tagline: "Recreation and residence",
        color: "#3a7535",
        summary:
          "Two user groups in one harmonious design: a small residential neighborhood with shared community space on the west, and a multi-level sports center for indoor and outdoor recreation on the east.",
        features: [
          "Bungalow-style homes with a welcome sign, courtyard, lawn and covered parking",
          "A Community Gathering Center with a game room and a quieter lounge",
          "A sports center built into the hillside, with the gym above and a pool at the bottom of the bowl",
          "Two multi-use sports fields on the racetrack lawn",
          "New prairie restored on the western hills of the bowl",
          "A wooded mountain bike course and an accessible multi-use trail",
        ],
        plan: image("sports-master-plan"),
        views: this.images.many([
          "sports-neighborhood",
          "sports-front",
          "sports-back",
          "sports-gym",
          "sports-pool",
          "sports-sign",
          "sports-courtyard",
          "sports-game-room",
          "sports-lounge",
          "sports-bike",
          "sports-trail",
        ]),
        hotspots: [
          { label: "Neighborhood entry & sign", x: 29.5, y: 22, imageId: "sports-sign" },
          { label: "Bungalow homes", x: 35, y: 30, imageId: "sports-neighborhood" },
          { label: "Neighborhood courtyard", x: 38, y: 37, imageId: "sports-courtyard" },
          { label: "Community gathering center", x: 37.2, y: 46, imageId: "sports-game-room" },
          { label: "Sports center", x: 67, y: 30, imageId: "sports-front" },
          { label: "Multi-use sports fields", x: 66.5, y: 47, imageId: "sports-back" },
          { label: "Prairie restoration", x: 56.5, y: 52, imageId: "sports-trail" },
          { label: "Mountain bike course", x: 17, y: 64, imageId: "sports-bike" },
        ],
      }),
      new Scheme({
        id: "eco",
        title: "Ecological Tourism",
        tagline: "Learning on the land",
        color: "#8c6112",
        summary:
          "Attracts small groups, possibly the size of a classroom, for a long day or an overnight stay. Activities teach about plants, equestrian training, agriculture and livestock, and give visitors the chance to learn about the land and about each other.",
        features: [
          "A Welcome Center 10 to 12 feet above grade, with steps and a 5% accessible path",
          "Formal pollinator gardens and a terraced garden of medicinal plants",
          "Rodeo games and animal education in the central racetrack bowl",
          "Horse stables focused on healing through time spent with horses",
          "A new stream connecting the ponds past the phytoremediation area",
          "Birding, a wetland ropes course, archery and yurts for overnight stays",
        ],
        plan: image("eco-master-plan"),
        views: this.images.many([
          "eco-welcome",
          "eco-interior",
          "eco-arrival",
          "eco-gateway",
          "eco-terrace",
          "eco-rodeo",
          "eco-barn",
          "eco-trail",
          "eco-phyto",
          "eco-birding",
          "eco-ropes",
          "eco-yurt",
          "eco-archery",
        ]),
        hotspots: [
          { label: "Horse trail", x: 21, y: 42, imageId: "eco-trail" },
          { label: "Ropes course", x: 16.8, y: 67, imageId: "eco-ropes" },
          { label: "Connected ponds & phytoremediation", x: 33.6, y: 55, imageId: "eco-phyto" },
          { label: "Lookout deck & birding", x: 43.6, y: 47.5, imageId: "eco-birding" },
          { label: "Entry & parking", x: 45.7, y: 28.5, imageId: "eco-arrival" },
          { label: "Welcome center", x: 56.6, y: 33, imageId: "eco-welcome" },
          { label: "Formal & terraced gardens", x: 56.8, y: 39.5, imageId: "eco-gateway" },
          { label: "Rodeo games", x: 65.7, y: 45, imageId: "eco-rodeo" },
          { label: "Stables & horse therapy", x: 75.9, y: 47, imageId: "eco-barn" },
          { label: "Yurt glade", x: 65, y: 77, imageId: "eco-yurt" },
        ],
      }),
    ];

    return new Project({
      title: "Thunder Hill",
      accent: "Speedway",
      subtitle: "Empowering community through creative visioning",
      summary:
        "A community visioning project for the Old Thunder Hill Speedway site with the Prairie Band Potawatomi Nation, and the SDSU School of Design's first semester-long collaboration with the Nation and the Tribal Technical Assistance to Brownfields (Tribal TAB) program.",
      facts: [
        { label: "Partner", value: "Prairie Band Potawatomi Nation" },
        { label: "Program", value: "Tribal TAB · Kansas State University" },
        { label: "Studio", value: "SDSU School of Design" },
        { label: "Team", value: "4 faculty · 11 students · 5 disciplines" },
        { label: "My role", value: "Landscape architecture student" },
        { label: "Proposal", value: "March 2026" },
      ],
      overview: [
        {
          title: "The site",
          icon: "map-pin",
          text: "The Old Thunder Hill Speedway is a former racetrack set within a natural bowl, surrounded by prairie hillsides, woodland and ponds. Part of the property includes an arsenic-impacted area, which the schemes protect with fencing, plantings and phytoremediation.",
        },
        {
          title: "The approach",
          icon: "compass",
          text: "A new hybrid internship and interdisciplinary model for everyone involved. Rather than arriving as experts, we acted as translators: listening carefully, then turning spoken ideas into visual stories the community could react to and refine.",
        },
        {
          title: "My role",
          icon: "users",
          highlight: true,
          text: "I was one of three landscape architecture students on an 11-student team spanning landscape architecture, architecture, interior design, graphic design and studio art, working alongside four faculty and partners from the Nation and Tribal TAB.",
        },
      ],
      principle:
        "Imperfect hand drawings invite conversation. They signal that ideas are still evolving, unlike finished-looking computer images, so the community stays in the driver's seat.",
      principleSource: "Design principle · Thunder Hill visioning process",
      process: [
        {
          title: "Learn",
          icon: "book-open",
          text: "Before visiting, we learned the community's history from tribal members, along with the background of TAB and Tribal TAB.",
        },
        {
          title: "Listen",
          icon: "message",
          text: "Sessions with PBPN government and employees, with Elders, and with the wider community put local voices first.",
        },
        {
          title: "Prioritize",
          icon: "dots",
          text: "Tables brainstormed possibilities, chose their best ideas to present, then placed dots beside their favorites.",
        },
        {
          title: "Sketch",
          icon: "pencil",
          text: "Students and faculty hand-drew design sketches, translating spoken ideas into images people could discuss.",
        },
        {
          title: "Envision",
          icon: "layers",
          text: "Multiple schematic options help leaders make informed decisions with design and construction professionals.",
        },
      ],
      community: this.images.many(["community-morning-meeting", "community-presenting", "community-dot-voting", "community-evening"]),
      insights: new CommunityInsights(
        [
          { label: "Horses & camping", votes: 27 },
          { label: "Housing", votes: 23 },
          { label: "Community activities venue", votes: 10 },
          { label: "Active recreation", votes: 6 },
        ],
        [
          { text: "reservation", weight: 2 },
          { text: "history", weight: 4 },
          { text: "eagles", weight: 2 },
          { text: "education", weight: 5 },
          { text: "youth", weight: 2 },
          { text: "culture", weight: 3 },
          { text: "home", weight: 4 },
          { text: "plants", weight: 3 },
          { text: "center", weight: 5 },
          { text: "wildlife", weight: 2 },
          { text: "museum", weight: 4 },
          { text: "land", weight: 3 },
          { text: "rodeo", weight: 4 },
          { text: "community", weight: 3 },
          { text: "elders", weight: 2 },
          { text: "place", weight: 5 },
          { text: "water", weight: 3 },
          { text: "learn", weight: 3 },
          { text: "tribe", weight: 4 },
          { text: "food", weight: 2 },
          { text: "trails", weight: 3 },
          { text: "space", weight: 4 },
          { text: "kids", weight: 2 },
          { text: "teach", weight: 3 },
          { text: "members", weight: 4 },
          { text: "natural", weight: 2 },
          { text: "sovereignty", weight: 3 },
          { text: "keep", weight: 3 },
          { text: "trees", weight: 1 },
          { text: "jobs", weight: 2 },
          { text: "nursing", weight: 2 },
          { text: "speakers", weight: 1 },
          { text: "sports", weight: 2 },
          { text: "local", weight: 1 },
        ],
        "A place for education, history, and culture",
      ),
      schemes,
      team: [
        {
          title: "Faculty",
          members: [
            { name: "Pat Crawford, Ph.D.", role: "Director, School of Design" },
            { name: "Robert Dalton, Ph.D.", role: "Assistant Professor, Landscape Architecture" },
            { name: "Marisa Ten Brink, MFA", role: "Assistant Professor, Graphic Design" },
            { name: "Shannon Frewaldt, MFA", role: "Lecturer, Studio Arts" },
          ],
        },
        {
          title: "Students",
          members: [
            { name: "Alexis Anderson", role: "Landscape Architecture" },
            { name: "Megan Begeman", role: "Interior Design" },
            { name: "Sienna Folkerts", role: "Graphic Design" },
            { name: "Keoki Halemano", role: "Landscape Architecture" },
            { name: "Murphy James", role: "Studio Arts" },
            { name: "Jake Johnson", role: "Landscape Architecture" },
            { name: "Kort Kooiman", role: "Architecture" },
            { name: "Frances Kouri", role: "Interior Design" },
            { name: "Addy Loof", role: "Studio Arts" },
            { name: "Mackenzie Nelsen", role: "Graphic Design" },
            { name: "Emmanuel Rodriguez Hernandez", role: "Graphic Design" },
          ],
        },
        {
          title: "Prairie Band Potawatomi Nation",
          members: [
            { name: "Emma O'Neill", role: "Environmental Technician" },
            { name: "Virginia LeClere", role: "Environmental Manager" },
          ],
        },
        {
          title: "Tribal TAB",
          members: [
            { name: "Oral Saulters", role: "Tribal Initiatives Director" },
            { name: "Jennifer Clancey", role: "Outreach Innovation & Marketing Director" },
            { name: "Cuauhtemoc Landeros", role: "Tribal Program Manager" },
            { name: "Michaela Shirley", role: "Tribal Program Manager" },
            { name: "Jacob Rohter", role: "TAB R7 Assistant Regional Director" },
            { name: "Hayley Veilleux", role: "Marketing, Communications & Media Coordinator" },
          ],
        },
      ],
      owner: "Alexis Anderson",
      links: [
        { kicker: "Full proposal · PDF", label: "Read the visioning boards", href: SDSU_PROPOSAL_PDF },
        { kicker: "SDSU School of Design", label: "View the project page", href: SDSU_PROJECT_PAGE },
      ],
      panorama: image("site-panorama"),
      credit:
        "Drawings, plans and photographs from the Thunder Hill Speedway proposal by the SDSU School of Design team, produced with the Prairie Band Potawatomi Nation and the Tribal Technical Assistance to Brownfields program at Kansas State University, an EPA-funded program.",
    });
  }

  private createDeansList(): DeansListRecord {
    const source = (term: string, label: string): SourceLink => ({ label, href: this.deansListUrl(term) });
    return new DeansListRecord("South Dakota State University", "Each requires at least 12 credits and a 3.5+ GPA on a 4.0 scale.", [
      new Semester({ term: "Fall", year: 2024, note: "4.0 GPA", source: source("fall-2024", "Fall 2024 list") }),
      new Semester({ term: "Spring", year: 2025, source: source("spring-2025", "Spring 2025 list") }),
      new Semester({ term: "Fall", year: 2025, source: source("fall-2025", "Fall 2025 list") }),
      new Semester({ term: "Spring", year: 2026, source: source("spring-2026", "Spring 2026 list") }),
    ]);
  }

  private createHonors(): Honor[] {
    return [
      new Honor({
        result: "Juried Student Art & Design Competition",
        title: "Toys and Wine",
        event: "Graphite on paper",
        organization: "SDSU School of Design",
        date: "2025",
        location: "Brookings, SD",
        icon: "pencil",
        featured: true,
        image: this.images.get("toys-and-wine"),
        description:
          "My graphite drawing \"Toys and Wine\" was recognized in SDSU's Juried Student Art & Design Competition. I was one of four landscape architecture students honored that year, and the recognized work was featured in the student exhibition at the Ritz Gallery in Grove Hall.",
        note: "Announced by the SDSU Landscape Architecture program",
        sources: [],
      }),
      new Honor({
        result: "4th in State · Bronze Pin",
        title: "Agricultural Communications",
        event: "South Dakota State FFA Leadership Development Events",
        organization: "Belle Fourche FFA",
        date: "December 2023",
        location: "Rapid City, SD",
        icon: "medal",
        description:
          "As a four-member team of communication consultants, we developed a written media plan, presented it to a panel of judges and completed individual quiz and editing practicums.",
        sources: [{ label: "Belle Fourche Beacon", href: BEACON_STATE_LDE }],
      }),
      new Honor({
        result: "1st Place",
        title: "Agricultural Communications",
        event: "Rushmore Leadership Retreat",
        organization: "Belle Fourche FFA",
        date: "October 2023",
        location: "Belle Fourche, SD",
        icon: "trophy",
        description:
          "Our team took first place in agricultural communications at the annual leadership development event hosted by the Belle Fourche FFA chapter, where 14 chapters competed across 11 events.",
        sources: [{ label: "Belle Fourche Beacon", href: BEACON_RUSHMORE }],
      }),
      new Honor({
        result: "\"A\" Honor Roll",
        title: "Sophomore, junior & senior years",
        event: "Belle Fourche High School",
        organization: "Belle Fourche High School",
        date: "2021 to 2024",
        location: "Belle Fourche, SD",
        icon: "star",
        description:
          "I was named to the \"A\" Honor Roll for the fall 2021 semester as a sophomore, spring 2023 as a junior and again on the senior honor roll published in January 2024.",
        sources: [
          { label: "Fall 2021", href: BEACON_HONOR_ROLL_2022 },
          { label: "Spring 2023", href: BEACON_HONOR_ROLL_2023 },
          { label: "Senior year", href: BEACON_HONOR_ROLL_2024 },
        ],
      }),
    ];
  }

  private createMilestones(): Milestone[] {
    return [
      new Milestone({
        period: "Fall 2026",
        title: "Sustainability Club",
        organization: "South Dakota State University",
        location: "Brookings, SD",
        kind: "community",
        summary: "I spent an evening with the Sustainability Club cleaning up the Brookings Food Forest and weaving a compost bin by hand.",
        points: [],
        tags: ["Stewardship", "Food forest", "Composting"],
        photo: this.images.get("sustainability-club"),
      }),
      new Milestone({
        period: "Fall 2026",
        title: "Parks for Pollinators BioBlitz",
        organization: "Brookings Parks · Dakota Nature Park",
        location: "Brookings, SD",
        kind: "community",
        summary:
          "We had a great turnout at the Brookings Parks for Pollinators BioBlitz, where I shared educational activities with the public alongside the Geography and Ecology Clubs.",
        points: [],
        tags: ["Pollinators", "Public outreach"],
        photo: this.images.get("pollinator-bioblitz"),
      }),
      new Milestone({
        period: "Fall 2026",
        title: "ASLA 2026 Conference on Landscape Architecture",
        organization: "American Society of Landscape Architects",
        location: "Los Angeles, CA",
        kind: "event",
        summary:
          "I traveled to Los Angeles with SDSU landscape architecture students for the national ASLA conference, a chance to learn from the profession and experience a new city together.",
        points: [],
        tags: ["ASLA", "Professional development"],
        photo: this.images.get("asla-2026"),
      }),
      new Milestone({
        period: "2025 to 2026",
        title: "Thunder Hill Speedway Visioning Team",
        organization: "SDSU School of Design × Prairie Band Potawatomi Nation × Tribal TAB",
        location: "Interdisciplinary studio",
        kind: "studio",
        summary:
          "I was one of three landscape architecture students on the School of Design's first semester-long collaboration with the Prairie Band Potawatomi Nation and Tribal TAB.",
        points: [
          "11 students from landscape architecture, architecture, interior design, graphic design and studio art",
          "Our team engaged tribal government staff, Elders and community members through visioning meetings and dot voting",
          "We translated community ideas into hand-drawn sketches and three schemes: Rustic Event Center, Sports & Housing and Ecological Tourism",
        ],
        tags: ["Community visioning", "Master planning", "Hand sketching"],
      }),
      new Milestone({
        period: "2024 to Present",
        title: "Bachelor of Landscape Architecture",
        organization: "South Dakota State University · School of Design",
        location: "Brookings, SD",
        kind: "education",
        current: true,
        summary:
          "A four-year, 120-credit program in the College of Arts, Humanities & Social Sciences, fully accredited by the Landscape Architectural Accreditation Board.",
        points: [
          "Dean's List every semester: fall 2024, spring 2025, fall 2025 and spring 2026",
          "Studio work spanning community visioning, master planning and hand-drawn design",
          "Working both analog and digitally, in the studio and out in the field",
        ],
        tags: ["LAAB-accredited", "120 credits", "Dean's List ×4"],
        photo: this.images.get("field-sketching"),
      }),
      new Milestone({
        period: "2023",
        title: "Agricultural Communications Team",
        organization: "Belle Fourche FFA Chapter",
        location: "Belle Fourche, SD",
        kind: "leadership",
        summary:
          "I competed in agricultural communications, where a team acts as communication consultants to plan, write and present a media campaign.",
        points: [
          "Developed a written media plan and presented it to a panel of judges",
          "Completed individual practicums: a quiz and an editing exercise",
          "1st place at the Rushmore Leadership Retreat and 4th in state with a bronze pin at the State LDEs",
        ],
        tags: ["Media planning", "Public presentation", "Teamwork"],
      }),
      new Milestone({
        period: "Class of 2024",
        title: "High School Diploma",
        organization: "Belle Fourche High School",
        location: "Belle Fourche, SD",
        kind: "education",
        summary: "I graduated from Belle Fourche High School before beginning the landscape architecture program at SDSU.",
        points: ["\"A\" Honor Roll as a sophomore, junior and senior", "Member of the Belle Fourche FFA chapter"],
        tags: ["\"A\" Honor Roll", "FFA"],
      }),
    ];
  }

  private createToolkit(): ToolGroup[] {
    return [
      new ToolGroup({
        title: "Design practice",
        caption: "Methods from studio and the Thunder Hill visioning work.",
        icon: "compass",
        items: [
          "Community visioning",
          "Stakeholder engagement",
          "Hand sketching",
          "Perspective drawing",
          "Graphite drawing",
          "Master planning",
          "Site design",
          "Native & pollinator planting",
          "Phytoremediation concepts",
          "Interdisciplinary collaboration",
        ],
      }),
      new ToolGroup({
        title: "Communication",
        caption: "Grounded in FFA agricultural communications.",
        icon: "megaphone",
        items: ["Written media plans", "Presenting to judges & panels", "Editing", "Visual storytelling", "Public outreach", "Teamwork"],
      }),
      new ToolGroup({
        title: "Studio software",
        caption: "Core tools of the SDSU landscape architecture curriculum.",
        icon: "cursor",
        items: [
          "AutoCAD",
          "SketchUp Pro",
          "Lumion",
          "QGIS",
          "Adobe Photoshop",
          "Adobe Illustrator",
          "Adobe InDesign",
          "Adobe Acrobat",
          "Microsoft 365",
        ],
      }),
    ];
  }
}
