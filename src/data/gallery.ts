/**
 * "Off the clock" carousel. Location data was stripped when these were
 * resized. Europe photos are from the August 2026 trip.
 *
 * `wide` items get a landscape tile; `video` items autoplay muted on loop.
 */
export interface Photo {
  src: string;
  alt: string;
  caption?: string;
  wide?: boolean;
  /** CSS object-position, for tall crops of wide photos. */
  position?: string;
  /** mp4 path; `src` is then the poster frame. */
  video?: string;
}

export const gallery: Photo[] = [
  { src: "/images/basketball.jpg", alt: "Zuhair holding the Interhouse Cup trophy in a UTSC basketball jersey", caption: "Interhouse Cup, UTSC basketball" },
  { src: "/images/gallery/cabin-cooking.jpg", alt: "Friends gathered around a table of noodles Zuhair cooked at a cabin", caption: "Cooking for the crew at the cabin" },
  { src: "/images/gallery/camp-poker.jpg", video: "/videos/camp-poker.mp4", alt: "Short clip of a poker game with friends at the cabin", caption: "Cabin poker night" },
  { src: "/images/gallery/alps.jpg", alt: "Zuhair looking out over a turquoise alpine lake surrounded by mountains", caption: "Up in the Alps" },
  { src: "/images/gallery/cathedral.jpg", alt: "Zuhair sitting on the steps of the Duomo di Milano", caption: "Duomo di Milano" },
  { src: "/images/gallery/boat.jpg", alt: "Zuhair steering a small boat on Lake Como", caption: "Taking the wheel on Lake Como" },
  { src: "/images/gallery/night-walk.jpg", alt: "Zuhair leaning on a railing on a lit-up street in Rome at night", caption: "Night out in Rome" },
  { src: "/images/gallery/canal-bridge.jpg", alt: "Zuhair standing on a tree-lined canal bridge in the Netherlands", caption: "Canals in the Netherlands" },
  { src: "/images/gallery/scooter.jpg", alt: "Zuhair leaning on a scooter by a lake", caption: "Scooter break" },
  { src: "/images/gallery/camp-breakfast.jpg", alt: "A table of breakfast cooked on a camping trip: noodles, eggs, grilled beef and salad", caption: "Camp breakfast, made from scratch", wide: true },
  { src: "/images/gallery/xanadu-visit.jpg", alt: "Zuhair with a group in front of Xanadu's Borealis quantum computer", caption: "Visiting Xanadu's Borealis", wide: true },
  { src: "/images/gallery/soccer.jpg", alt: "Zuhair and a friend on the soccer field in UTSC pinnies", caption: "Soccer at UTSC" },
  { src: "/images/gallery/tennis-court.jpg", alt: "The UTSC tennis courts on a sunny day", caption: "UTSC courts: I play here and supervise them" },
  { src: "/images/gallery/cricket-nets.jpg", alt: "Friends padding up in the cricket nets", caption: "Cricket net session" },
];
