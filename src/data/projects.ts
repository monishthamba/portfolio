export type ProjectLayout = "wide" | "portrait" | "full" | "offset" | "pair";

export interface ProjectVideo {
  src: string;
  poster: string;
  alt: string;
}

export interface Project {
  id: number;
  slug: string;
  title: string;
  category: "Commercial" | "Portrait" | "Editorial" | "Campaign" | "Personal";
  year: string;
  location: string;
  cover: string;
  hero?: string;
  description?: string;
  images: string[];
  video?: string;
  videos: ProjectVideo[];
  layout: ProjectLayout;
  coverAlt: string;
}

export const projects: Project[] = [
  {
    id: 1,
    slug: "fuaark-fight-stories",
    title: "Fuaark / Fight Stories",
    category: "Campaign",
    year: "2026",
    location: "India",
    cover: "/media/fuaark/cover.jpg",
    hero: "/media/fuaark/cover.jpg",
    images: ["/media/fuaark/02.jpg", "/media/fuaark/03.jpg"],
    video: "/media/fuaark/jessica-cage.mp4",
    videos: [
      {
        src: "/media/fuaark/jessica-cage.mp4",
        poster: "/media/fuaark/cover.jpg",
        alt: "Athlete standing inside a training cage for Fuaark",
      },
      {
        src: "/media/fuaark/boxing.mp4",
        poster: "/media/fuaark/02.jpg",
        alt: "Boxing campaign film for Fuaark",
      },
      {
        src: "/media/fuaark/arm-wrestling.mp4",
        poster: "/media/fuaark/03.jpg",
        alt: "Arm wrestling campaign film for Fuaark",
      },
    ],
    layout: "wide",
    coverAlt: "Fuaark athlete framed against a chain-link training cage",
  },
  {
    id: 2,
    slug: "hira-light-studies",
    title: "Hira / Light Studies",
    category: "Commercial",
    year: "2026",
    location: "India",
    cover: "/media/hira/cover.jpg",
    hero: "/media/hira/cover.jpg",
    images: ["/media/hira/02.jpg", "/media/hira/03.jpg"],
    video: "/media/hira/01.mp4",
    videos: [
      { src: "/media/hira/01.mp4", poster: "/media/hira/cover.jpg", alt: "Hira beauty film, first study" },
      { src: "/media/hira/02.mp4", poster: "/media/hira/02.jpg", alt: "Hira beauty film, second study" },
      { src: "/media/hira/03.mp4", poster: "/media/hira/03.jpg", alt: "Hira beauty film, third study" },
    ],
    layout: "portrait",
    coverAlt: "Beauty portrait with a Hira fragrance bottle and prismatic light",
  },
  {
    id: 3,
    slug: "klr-matchday",
    title: "KLR / Matchday",
    category: "Editorial",
    year: "2026",
    location: "India",
    cover: "/media/klr/cover.jpg",
    hero: "/media/klr/cover.jpg",
    images: ["/media/klr/02.jpg", "/media/klr/03.jpg"],
    video: "/media/klr/01.mp4",
    videos: [
      { src: "/media/klr/01.mp4", poster: "/media/klr/cover.jpg", alt: "KLR football film, first cut" },
      { src: "/media/klr/02.mp4", poster: "/media/klr/02.jpg", alt: "KLR football film, second cut" },
      { src: "/media/klr/03.mp4", poster: "/media/klr/03.jpg", alt: "KLR football film, third cut" },
    ],
    layout: "full",
    coverAlt: "Football players celebrating on the pitch",
  },
  {
    id: 4,
    slug: "ahan-shetty-in-frame",
    title: "Ahan Shetty / In Frame",
    category: "Portrait",
    year: "2026",
    location: "India",
    cover: "/media/ahan-shetty/cover.jpg",
    hero: "/media/ahan-shetty/cover.jpg",
    images: [],
    video: "/media/ahan-shetty/film.mp4",
    videos: [
      { src: "/media/ahan-shetty/film.mp4", poster: "/media/ahan-shetty/cover.jpg", alt: "Ahan Shetty portrait film" },
    ],
    layout: "offset",
    coverAlt: "Ahan Shetty seated for a daylight portrait",
  },
  {
    id: 5,
    slug: "pride-of-cow-issabelle",
    title: "Pride of Cow / Issabelle",
    category: "Commercial",
    year: "2026",
    location: "India",
    cover: "/media/pride-of-cow/cover.jpg",
    hero: "/media/pride-of-cow/cover.jpg",
    images: [],
    video: "/media/pride-of-cow/issabelle.mp4",
    videos: [
      {
        src: "/media/pride-of-cow/issabelle.mp4",
        poster: "/media/pride-of-cow/cover.jpg",
        alt: "Pride of Cow kitchen campaign film with Issabelle",
      },
    ],
    layout: "pair",
    coverAlt: "A kitchen scene from the Pride of Cow campaign",
  },
  {
    id: 6,
    slug: "rajpal-yadav-character",
    title: "Rajpal Yadav / Character",
    category: "Portrait",
    year: "2026",
    location: "India",
    cover: "/media/rajpal-yadav/cover.jpg",
    hero: "/media/rajpal-yadav/cover.jpg",
    images: [],
    video: "/media/rajpal-yadav/film.mp4",
    videos: [
      { src: "/media/rajpal-yadav/film.mp4", poster: "/media/rajpal-yadav/cover.jpg", alt: "Rajpal Yadav character portrait film" },
    ],
    layout: "portrait",
    coverAlt: "Rajpal Yadav in a vivid orange-and-cream character portrait",
  },
];

export const projectCategories = ["All", "Campaign", "Commercial", "Editorial", "Portrait", "Personal"] as const;
