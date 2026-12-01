import { cloudinaryImage, cloudinaryVideo } from "@/lib/cloudinary";

const boardProduct = cloudinaryImage("ephtech/assets/images/board-product");
const panelInstall = cloudinaryImage("ephtech/assets/images/panel-install");
const projectCivic = cloudinaryImage("ephtech/assets/images/project-civic");
const projectCommercial = cloudinaryImage("ephtech/assets/images/project-commercial");
const projectResidence = cloudinaryImage("ephtech/assets/images/project-residence");
const serviceDesignPlan = cloudinaryImage("ephtech/assets/images/service-design-plan");
const serviceImport = cloudinaryImage("ephtech/assets/images/service-import");
const serviceImportCranes = cloudinaryImage("ephtech/assets/images/service-import-cranes");
const serviceImportPort = cloudinaryImage("ephtech/assets/images/service-import-port");
const serviceImportShip = cloudinaryImage("ephtech/assets/images/service-import-ship");
const serviceLandscaping = cloudinaryImage("ephtech/assets/images/service-landscaping");
const serviceRoad = cloudinaryImage("ephtech/assets/images/service-road");
const serviceRoadFinish = cloudinaryImage("ephtech/assets/images/service-road-finish");
const serviceRoadMachinery = cloudinaryImage("ephtech/assets/images/service-road-machinery");
const serviceRoadPaving = cloudinaryImage("ephtech/assets/images/service-road-paving");
const teamSite = cloudinaryImage("ephtech/assets/images/team-site");
const workBuild = cloudinaryImage("ephtech/assets/images/work-build");
const workCeiling = cloudinaryImage("ephtech/assets/images/work-ceiling");
const workCeilingDetail = cloudinaryImage("ephtech/assets/images/work-ceiling-detail");
const workDetail = cloudinaryImage("ephtech/assets/images/work-detail");
const workInterior = cloudinaryImage("ephtech/assets/images/work-interior");
const workRealEstate = cloudinaryImage("ephtech/assets/images/work-real-estate");
const workStairs = cloudinaryImage("ephtech/assets/images/work-stairs");

export type ServiceGalleryItem = {
  image: string;
  alt: string;
  note: "Completed work" | "Illustrative image" | "Client site";
  video?: string;
};

export type CompanyService = {
  slug: string;
  title: string;
  summary: string;
  cardSummary: string;
  description: string;
  image: string;
  alt: string;
  imageNote: "Completed work" | "Illustrative image";
  gallery: ServiceGalleryItem[];
  capabilities: string[];
  outcomes: string[];
  caseStudy?: {
    title: string;
    summary: string;
    location: string;
    scope: string;
    product: string;
    highlights: string[];
    video: string;
    poster: string;
    alt: string;
    href: string;
  };
};

export const companyServices: CompanyService[] = [
  {
    slug: "design-and-building-projects",
    title: "Design & Building Projects",
    summary:
      "A single team to take a building project from early design coordination through construction and handover.",
    cardSummary: "From design coordination to construction and handover.",
    description:
      "We coordinate the design, the programme and the site team so the building you brief is the building that gets delivered. The service covers project planning, design coordination, construction delivery and handover support, with clear reporting throughout.",
    image: serviceDesignPlan,
    alt: "Architectural floor plan with room layouts and measured dimensions.",
    imageNote: "Illustrative image",
    gallery: [
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142891/ephtech/media/design-build/01.jpg",
        alt: "Building under construction with blockwork and a pitched roof.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142893/ephtech/media/design-build/02.jpg",
        alt: "Two-storey building under construction with scaffolding.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142895/ephtech/media/design-build/03.jpg",
        alt: "Roof structure and ceiling framing under construction.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142897/ephtech/media/design-build/04.jpg",
        alt: "Timber roof framing on a residential building.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142899/ephtech/media/design-build/05.jpg",
        alt: "Completed two-storey building with balconies.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142902/ephtech/media/design-build/06.jpg",
        alt: "Completed house with a hipped roof.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142904/ephtech/media/design-build/07.jpg",
        alt: "Ground slab and site team at work.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142906/ephtech/media/design-build/08.jpg",
        alt: "Curved staircase formwork under construction.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142909/ephtech/media/design-build/09.jpg",
        alt: "Reinforced concrete staircase under construction.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142911/ephtech/media/design-build/10.jpg",
        alt: "Groundworks and site team preparing a building footprint.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142913/ephtech/media/design-build/11.jpg",
        alt: "Foundation slab and reinforcement on site.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142915/ephtech/media/design-build/12.jpg",
        alt: "Staircase blockwork and reinforcement in progress.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142918/ephtech/media/design-build/13.jpg",
        alt: "Building frame at first-floor level.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142920/ephtech/media/design-build/14.jpg",
        alt: "Foundation blockwork and reinforcement.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142922/ephtech/media/design-build/15.jpg",
        alt: "Blockwork walls at foundation level.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142925/ephtech/media/design-build/16.jpg",
        alt: "Ground-floor slab with reinforcement laid out.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142928/ephtech/media/design-build/17.jpg",
        alt: "Blockwork walls and site progress.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142930/ephtech/media/design-build/18.jpg",
        alt: "New house under construction with scaffolding and a completed roof.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142932/ephtech/media/design-build/19.jpg",
        alt: "Apartment block under construction with brick and stone cladding.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143088/ephtech/media/selected-work/05.jpg",
        alt: "Completed beige building with tall arched windows and a balcony.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143090/ephtech/media/selected-work/06.jpg",
        alt: "Completed building with a blue roof and an Ephtech sign.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143096/ephtech/media/selected-work/09.jpg",
        alt: "Completed two-storey building with columns and a paved forecourt.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143098/ephtech/media/selected-work/10.jpg",
        alt: "Illustrative render of a blue-roof residence with a paved driveway.",
        note: "Illustrative image",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142933/ephtech/media/design-build/video-01.jpg",
        video: cloudinaryVideo("ephtech/videos/design-build/01"),
        alt: "Site progress video.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142936/ephtech/media/design-build/video-02.jpg",
        video: cloudinaryVideo("ephtech/videos/design-build/02"),
        alt: "Construction works video.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142938/ephtech/media/design-build/video-03.jpg",
        video: cloudinaryVideo("ephtech/videos/design-build/03"),
        alt: "Site progress video.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142940/ephtech/media/design-build/video-04.jpg",
        video: cloudinaryVideo("ephtech/videos/design-build/04"),
        alt: "Construction works video.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142942/ephtech/media/design-build/video-05.jpg",
        video: cloudinaryVideo("ephtech/videos/design-build/05"),
        alt: "Site progress video.",
        note: "Client site",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142944/ephtech/media/design-build/video-06.jpg",
        video: cloudinaryVideo("ephtech/videos/design-build/06"),
        alt: "Construction works video.",
        note: "Client site",
      },
    ],
    capabilities: [
      "Project planning and programme development",
      "Design coordination and buildability review",
      "Residential and commercial building delivery",
      "Site supervision and quality control",
      "Handover documentation and aftercare",
    ],
    outcomes: [
      "One point of accountability from brief to handover",
      "A programme agreed before mobilisation",
      "The same team carrying design intent through to site",
    ],
  },
  {
    slug: "interior-finishing",
    title: "Interior Finishing",
    summary:
      "Turnkey fit-out, suspended ceilings, partitions, feature walls, staircases, joinery and the final details that complete a space.",
    cardSummary: "Ceilings, partitions, joinery and final finishes.",
    description:
      "We take interiors from bare shell to a finished, usable space. The scope covers suspended ceilings, dry partitions, wall linings, feature walls, staircases, built-in joinery, screeding, painting and the final coordination of lighting and finishes.",
    image: workInterior,
    alt: "Finished living room with a white panel wall, ceiling and warm lighting.",
    imageNote: "Completed work",
    gallery: [
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142955/ephtech/media/finish-interiors/01.jpg",
        alt: "Suspended ceiling with a concealed blue light cove.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142957/ephtech/media/finish-interiors/02.jpg",
        alt: "Finished living room with a panel wall and a white ceiling.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142960/ephtech/media/finish-interiors/03.jpg",
        alt: "Wall panelling and ceiling detail in a finished room.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142962/ephtech/media/finish-interiors/04.jpg",
        alt: "Completed office fit-out with a suspended ceiling and wall panels.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142964/ephtech/media/finish-interiors/05.jpg",
        alt: "Feature ceiling with concealed lighting in a finished room.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142966/ephtech/media/finish-interiors/06.jpg",
        alt: "Stepped ceiling with recessed lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142968/ephtech/media/finish-interiors/07.jpg",
        alt: "White ceiling with a concealed LED strip and chandelier.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142970/ephtech/media/finish-interiors/08.jpg",
        alt: "Lay-in suspended ceiling with pendant fittings.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142972/ephtech/media/finish-interiors/09.jpg",
        alt: "Ceiling with recessed spotlights and a decorative centre.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142974/ephtech/media/finish-interiors/10.jpg",
        alt: "Angled feature ceiling with concealed lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142976/ephtech/media/finish-interiors/11.jpg",
        alt: "Coffered ceiling with warm cove lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142978/ephtech/media/finish-interiors/12.jpg",
        alt: "High ceiling with a geometric feature and pendant lights.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142981/ephtech/media/finish-interiors/13.jpg",
        alt: "Double-height ceiling with a decorative set-out.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142984/ephtech/media/finish-interiors/14.jpg",
        alt: "Formal living room with a detailed ceiling and curtains.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142985/ephtech/media/finish-interiors/15.jpg",
        alt: "Minimal white ceiling with concealed LED lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142987/ephtech/media/finish-interiors/16.jpg",
        alt: "Curved ceiling detail with recessed lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142990/ephtech/media/finish-interiors/17.jpg",
        alt: "Cathedral ceiling with a feature cross.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142992/ephtech/media/finish-interiors/18.jpg",
        alt: "Staircase with a panelled wall and concealed lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142995/ephtech/media/finish-interiors/19.jpg",
        alt: "White ceiling with concealed linear lighting and a pendant.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142996/ephtech/media/finish-interiors/20.jpg",
        alt: "Ceiling with concealed LED lighting and a central pendant.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143007/ephtech/media/finish-interiors/25.jpg",
        alt: "Double-height stair hall with a winding staircase and chandelier.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143006/ephtech/media/finish-interiors/24.jpg",
        alt: "Staircase with a decorative balustrade under blue accent lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143027/ephtech/media/finish-interiors/34.jpg",
        alt: "Gold trimmed feature column against a dark stone wall.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143040/ephtech/media/finish-interiors/41.jpg",
        alt: "Built-in media wall with display niches and a television.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143041/ephtech/media/finish-interiors/42.jpg",
        alt: "Arched entrance door with a stone surround and tiled steps.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143043/ephtech/media/finish-interiors/43.jpg",
        alt: "Circular coffered ceiling medallion with concealed lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143046/ephtech/media/finish-interiors/45.jpg",
        alt: "Ceiling with a gold star feature and a crystal chandelier.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143051/ephtech/media/finish-interiors/47.jpg",
        alt: "Double-height reception hall with a chandelier and feature staircase.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143053/ephtech/media/finish-interiors/48.jpg",
        alt: "Circular tiled floor medallion in a finished interior.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142999/ephtech/media/finish-interiors/21.jpg",
        alt: "Double-height entrance hall with a staircase and chandelier.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143001/ephtech/media/finish-interiors/22.jpg",
        alt: "Staircase with a dark balustrade and framed wall panels.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143003/ephtech/media/finish-interiors/23.jpg",
        alt: "Dark feature wall with framed panels against marble.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143009/ephtech/media/finish-interiors/26.jpg",
        alt: "Lobby with marble flooring and a detailed ceiling.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143011/ephtech/media/finish-interiors/27.jpg",
        alt: "Corridor with dark doors and recessed ceiling lights.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143013/ephtech/media/finish-interiors/28.jpg",
        alt: "Bathroom with green tiling and an ornate vanity.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143015/ephtech/media/finish-interiors/29.jpg",
        alt: "Room with gold-trimmed wall panels and a bench.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143017/ephtech/media/finish-interiors/30.jpg",
        alt: "Staircase with tiled steps and a textured wall.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143020/ephtech/media/finish-interiors/31.jpg",
        alt: "Corridor with textured walls and marble flooring.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143023/ephtech/media/finish-interiors/32.jpg",
        alt: "Room with a decorative ceiling, window and marble floor.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143025/ephtech/media/finish-interiors/33.jpg",
        alt: "Staircase with an ornate balustrade and chandelier.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143029/ephtech/media/finish-interiors/35.jpg",
        alt: "Wall lining detail in a finished room.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143031/ephtech/media/finish-interiors/36.jpg",
        alt: "Doorway with wall panels and a mirror.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143033/ephtech/media/finish-interiors/37.jpg",
        alt: "Door with an ornate surround and rug.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143035/ephtech/media/finish-interiors/38.jpg",
        alt: "Corridor with wall panels and ceiling details.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143036/ephtech/media/finish-interiors/39.jpg",
        alt: "Living room with curtains and a plant.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143038/ephtech/media/finish-interiors/40.jpg",
        alt: "Ceiling with a pink heart-shaped feature and lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143045/ephtech/media/finish-interiors/44.jpg",
        alt: "Burgundy ceiling with a circular cove and chandelier.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143049/ephtech/media/finish-interiors/46.jpg",
        alt: "Ceiling with linear LED lighting and a chandelier.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143055/ephtech/media/finish-interiors/49.jpg",
        alt: "Ceiling corner with decorative plaster detailing.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143057/ephtech/media/finish-interiors/50.jpg",
        alt: "Ornate gold mirror and wall panelling in a finished room.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143058/ephtech/media/finish-interiors/video-01.jpg",
        video: cloudinaryVideo("ephtech/videos/finish-interiors/01"),
        alt: "Interior finishing video: ceiling and wall works.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143060/ephtech/media/finish-interiors/video-02.jpg",
        video: cloudinaryVideo("ephtech/videos/finish-interiors/02"),
        alt: "Interior finishing video: completed room detailing.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143062/ephtech/media/finish-interiors/video-03.jpg",
        video: cloudinaryVideo("ephtech/videos/finish-interiors/03"),
        alt: "Interior finishing video: ceiling installation.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143065/ephtech/media/finish-interiors/video-04.jpg",
        video: cloudinaryVideo("ephtech/videos/finish-interiors/04"),
        alt: "Interior finishing video: feature ceiling and lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143067/ephtech/media/finish-interiors/video-05.jpg",
        video: cloudinaryVideo("ephtech/videos/finish-interiors/05"),
        alt: "Interior finishing video: staircase and wall finish.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143070/ephtech/media/finish-interiors/video-06.jpg",
        video: cloudinaryVideo("ephtech/videos/finish-interiors/06"),
        alt: "Completed kitchen and ceiling video.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143072/ephtech/media/finish-interiors/video-07.jpg",
        video: cloudinaryVideo("ephtech/videos/finish-interiors/07"),
        alt: "Interior finishing video: staircase, feature ceiling and lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143074/ephtech/media/finish-interiors/video-08.jpg",
        alt: "Corridor with blue accent lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143075/ephtech/media/finish-interiors/video-09.jpg",
        video: cloudinaryVideo("ephtech/videos/finish-interiors/09"),
        alt: "Interior finishing video: decorative ceiling and lighting.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143078/ephtech/media/finish-interiors/video-10.jpg",
        video: cloudinaryVideo("ephtech/videos/olavic/install-04"),
        alt: "Interior finishing video: finished ceiling and wall details.",
        note: "Completed work",
      },
    ],
    capabilities: [
      "Suspended ceilings and dry partitions",
      "Feature walls, wall linings and acoustic options",
      "Staircases and built-in joinery",
      "Screeding, painting and surface finishes",
      "Lighting and finish coordination",
    ],
    outcomes: [
      "One team responsible for ceilings, walls and the finished room",
      "Dry installation with no curing downtime",
      "A clean, coordinated handover",
    ],
    caseStudy: {
      title: "Assumpta Catholic Cathedral, Owerri",
      summary:
        "A completed kitchen fit-out in Olavic for Assumpta Catholic Cathedral, in Owerri, Imo State.",
      location: "Owerri, Imo State",
      scope: "Kitchen walls and ceiling, cabinetry and sink area",
      product: "Olavic dry wall and ceiling system",
      highlights: [
        "Olavic board for the kitchen walls and ceiling",
        "Cabinetry built with Olavic board",
        "Gold cabinetry, marble-look finishes and linear LED lighting",
        "Sink area detailed as part of the scheme",
      ],
      video: cloudinaryVideo(
        "ephtech/videos/case-studies/assumpta-cathedral/kitchen-walkthrough",
      ),
      poster: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796142889/ephtech/media/case-studies/assumpta-cathedral/kitchen-walkthrough-poster.jpg",
      alt: "Completed kitchen walkthrough with gold cabinetry and marble finishes.",
      href: "/board#case-study",
    },
  },
  {
    slug: "road-construction",
    title: "Road Construction",
    summary:
      "Roads, drainage and external works planned around the site, the traffic and the long-term maintenance of the surface.",
    cardSummary: "Roads, drainage and external works built around the site.",
    description:
      "Our civil works cover road formation, earthworks, drainage, paving and finishing. We plan the works around access and site logistics, then deliver a surface that drains, holds its profile and stands up to daily use.",
    image: serviceRoad,
    alt: "Road roller compacting asphalt on a road construction site.",
    imageNote: "Illustrative image",
    gallery: [
      {
        image: serviceRoad,
        alt: "Road roller compacting asphalt on a road construction site.",
        note: "Illustrative image",
      },
      {
        image: serviceRoadPaving,
        alt: "Paving equipment and crew laying asphalt on a road.",
        note: "Illustrative image",
      },
      {
        image: serviceRoadFinish,
        alt: "Newly paved road with traffic barriers during construction.",
        note: "Illustrative image",
      },
      {
        image: serviceRoadMachinery,
        alt: "Heavy machinery lined up for road construction.",
        note: "Illustrative image",
      },
    ],
    capabilities: [
      "Road formation and earthworks",
      "Drainage and stormwater works",
      "Paving, asphalt and surface finishing",
      "Kerbs, access and external works",
      "Site logistics and traffic planning",
    ],
    outcomes: [
      "Drainage considered before the surface is laid",
      "Works sequenced around access and live sites",
      "A maintainable finish, not just a finished surface",
    ],
  },
  {
    slug: "building-materials-supply",
    title: "Supply & Installation of Building Materials",
    summary:
      "Boards, ceiling systems, grids, channels and accessories supplied as one package — with installation support when needed.",
    cardSummary: "Boards, grids and system components delivered as one package.",
    description:
      "We supply modern building materials and the system components that go with them, so nothing is missing on site. Materials can be delivered from the branch closest to the project, with technical support and installation teams available where the scope requires it.",
    image: boardProduct,
    alt: "Stack of Olavic boards showing the factory-finished face.",
    imageNote: "Completed work",
    gallery: [
      {
        image: boardProduct,
        alt: "Stack of Olavic boards showing the factory-finished face.",
        note: "Completed work",
      },
      {
        image: workCeiling,
        alt: "Completed office interior with a suspended ceiling and wall panels.",
        note: "Completed work",
      },
      {
        image: panelInstall,
        alt: "Ceiling and wall panels being installed on site.",
        note: "Illustrative image",
      },
      {
        image: workCeilingDetail,
        alt: "Completed ceiling and wall detail.",
        note: "Completed work",
      },
    ],
    capabilities: [
      "Olavic boards and factory-finished panels",
      "Suspended ceiling grids and channels",
      "Jointing compounds, fasteners and accessories",
      "Site delivery and material scheduling",
      "Installation support and technical advice",
    ],
    outcomes: [
      "One supplier for the system, not a list of parts",
      "Materials scheduled to the programme",
      "Support from the same team that installs",
    ],
  },
  {
    slug: "building-materials-importation",
    title: "Importation of Modern Building Materials",
    summary:
      "Sourcing and importing modern materials for projects that need a specification beyond the local catalogue.",
    cardSummary: "Modern materials sourced, cleared and delivered to site.",
    description:
      "We source and import modern building materials for projects with specific performance, finish or availability requirements. The service covers supplier selection, shipping coordination, clearing and delivery to the branch or site.",
    image: serviceImport,
    alt: "Stacks of metal building panels and profiles inside a warehouse.",
    imageNote: "Illustrative image",
    gallery: [
      {
        image: serviceImport,
        alt: "Stacks of metal building panels and profiles inside a warehouse.",
        note: "Illustrative image",
      },
      {
        image: serviceImportShip,
        alt: "Stacked shipping containers on a cargo ship.",
        note: "Illustrative image",
      },
      {
        image: serviceImportPort,
        alt: "Container port with cranes, cargo ship and stacked containers.",
        note: "Illustrative image",
      },
      {
        image: serviceImportCranes,
        alt: "Cargo cranes working over a container ship at port.",
        note: "Illustrative image",
      },
    ],
    capabilities: [
      "Supplier sourcing and product verification",
      "Shipping and clearing coordination",
      "Import documentation and logistics",
      "Warehousing and branch distribution",
      "Site delivery and material handling",
    ],
    outcomes: [
      "Access to specifications beyond the local market",
      "A single coordination point for import logistics",
      "Materials delivered when the programme needs them",
    ],
  },
  {
    slug: "real-estate",
    title: "Real Estate",
    summary:
      "Property development and residential or commercial places, from land and concept through delivery.",
    cardSummary: "Property developed from land and concept to a finished place.",
    description:
      "We develop residential and commercial property with the same construction and finishing teams that deliver our building projects. The scope covers early feasibility, concept coordination, development delivery and project management.",
    image: workRealEstate,
    alt: "Completed residential building with a gated frontage.",
    imageNote: "Completed work",
    gallery: [
      {
        image: workRealEstate,
        alt: "Completed residential building with a gated frontage.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143092/ephtech/media/selected-work/07.jpg",
        alt: "Completed two-storey house with a hipped roof and balconies.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143094/ephtech/media/selected-work/08.jpg",
        alt: "Completed bungalow with a tiled roof and patterned walls.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143100/ephtech/media/selected-work/11.jpg",
        alt: "Completed courtyard with a patterned painted floor.",
        note: "Completed work",
      },
      {
        image: projectResidence,
        alt: "Modern residential house with large glazing and landscaped surroundings.",
        note: "Illustrative image",
      },
      {
        image: projectCommercial,
        alt: "Modern commercial building with a pool and terrace.",
        note: "Illustrative image",
      },
      {
        image: projectCivic,
        alt: "Contemporary civic building with a dramatic geometric facade.",
        note: "Illustrative image",
      },
    ],
    capabilities: [
      "Residential and commercial property development",
      "Land and feasibility coordination",
      "Concept and design coordination",
      "Development delivery and project management",
      "Handover and property presentation",
    ],
    outcomes: [
      "Construction knowledge applied at development stage",
      "One team from concept to completed property",
      "A finished place, not just a structure",
    ],
  },
  {
    slug: "landscaping",
    title: "Landscaping",
    summary:
      "External environments, planting, paving and the landscape details that complete a property.",
    cardSummary: "Planting, paving and external spaces that complete the property.",
    description:
      "Landscaping completes the way a property is experienced. We coordinate soft and hard landscaping, planting, paving and external works with the building and finishing programme so the outside is ready when the inside is.",
    image: serviceLandscaping,
    alt: "Modern house with a green lawn, garden and landscaped frontage.",
    imageNote: "Illustrative image",
    gallery: [
      {
        image: serviceLandscaping,
        alt: "Modern house with a green lawn, garden and landscaped frontage.",
        note: "Illustrative image",
      },
      {
        image: projectResidence,
        alt: "Modern residential house with mature planting and a landscaped setting.",
        note: "Illustrative image",
      },
      {
        image: workRealEstate,
        alt: "Completed residential exterior with a planted frontage and paved access.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143101/ephtech/media/selected-work/12.jpg",
        alt: "Completed boundary fence with brick piers and an iron gate.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143103/ephtech/media/selected-work/13.jpg",
        alt: "Completed tiled driveway and courtyard.",
        note: "Completed work",
      },
      {
        image: "https://res.cloudinary.com/drikcqdzp/image/upload/v1796143100/ephtech/media/selected-work/11.jpg",
        alt: "Completed courtyard with a patterned painted floor.",
        note: "Completed work",
      },
      {
        image: projectCommercial,
        alt: "Landscaped terrace and pool area at a modern property.",
        note: "Illustrative image",
      },
    ],
    capabilities: [
      "Soft landscaping and planting",
      "Paving and external circulation",
      "Garden and courtyard works",
      "External works coordination",
      "Property presentation and aftercare",
    ],
    outcomes: [
      "External works planned with the building programme",
      "A landscape that reads as part of the property",
      "One team for the last details, inside and out",
    ],
  },
];

export const getCompanyService = (slug: string) =>
  companyServices.find((service) => service.slug === slug);

export const companyStats = {
  rc: "RC 1216055",
  branches: "Lagos · Owerri · Aba",
  team: "One accountable team",
};

export const companyPrinciples = [
  {
    title: "One accountable team",
    body: "The same company can carry the brief, the build, the finish and the supply — or step in for a single service.",
  },
  {
    title: "Scope agreed first",
    body: "We confirm what is included, what is not, and the programme before mobilisation.",
  },
  {
    title: "Materials confirmed",
    body: "Systems, quantities and delivery are checked against the drawings and the site.",
  },
  {
    title: "Finish and aftercare",
    body: "Snagging, documentation and a clear handover close the job properly.",
  },
];

export const companyImage = workStairs;
export const companyDetail = workDetail;
export const companyTeam = teamSite;
export const companyBuild = workBuild;
