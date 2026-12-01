import { cloudinaryImage } from "@/lib/cloudinary";

export const images = {
  hero: cloudinaryImage("ephtech/assets/images/hero"),
  problemSite: cloudinaryImage("ephtech/assets/images/problem-site"),
  appCeiling: cloudinaryImage("ephtech/assets/images/app-ceiling"),
  appPartition: cloudinaryImage("ephtech/assets/images/app-partition"),
  appWall: cloudinaryImage("ephtech/assets/images/app-wall"),
  appFitout: cloudinaryImage("ephtech/assets/images/app-fitout"),
  projectResidence: cloudinaryImage("ephtech/assets/images/project-residence"),
  projectCivic: cloudinaryImage("ephtech/assets/images/project-civic"),
  projectCommercial: cloudinaryImage("ephtech/assets/images/project-commercial"),
  siteDrone: cloudinaryImage("ephtech/assets/images/site-drone"),
  drafting: cloudinaryImage("ephtech/assets/images/drafting"),
  office: cloudinaryImage("ephtech/assets/images/office"),
  ceilingDetail: cloudinaryImage("ephtech/assets/images/ceiling-detail"),
  featureWall: cloudinaryImage("ephtech/assets/images/feature-wall"),
  hallWorks: cloudinaryImage("ephtech/assets/images/hall-works"),
  heroInstall: cloudinaryImage("ephtech/assets/images/hero-install"),
  interiorWorks: cloudinaryImage("ephtech/assets/images/interior-works"),
  mediaWall: cloudinaryImage("ephtech/assets/images/media-wall"),
  panelInstall: cloudinaryImage("ephtech/assets/images/panel-install"),
};

export type Branch = {
  city: string;
  state: string;
  region: string;
  address: string[];
  phone: string;
};

export const branches: Branch[] = [
  {
    city: "Lagos",
    state: "Lagos",
    region: "South-West",
    address: ["Km 36, Lekki-Epe Expressway", "Kajola Bus Stop, Ibeju-Lekki", "Lagos State"],
    phone: "+234 803 251 9288",
  },
  {
    city: "Owerri",
    state: "Imo",
    region: "South-East",
    address: ["Suite 9, Graylite Plaza", "Area L, World Bank", "Owerri, Imo State"],
    phone: "+234 803 251 9288",
  },
  {
    city: "Aba",
    state: "Abia",
    region: "South-East",
    address: ["No. 8 Okigwe Road", "Opp. Okigwe Road Primary School / UBA", "Aba, Abia State"],
    phone: "+234 803 251 9288",
  },
];
