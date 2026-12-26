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
  { src: "/images/basketball.jpg", alt: "Zuhair holding the Interhouse Cup trophy in a UTSC basketball jersey", caption: "Basketball" },
  { src: "/videos/camp-poker.jpg", video: "/videos/camp-poker.mp4", alt: "Short clip of a poker game with friends at the cabin", caption: "Cabin poker night" },
  { src: "/images/gallery/alps.jpg", alt: "Zuhair looking out over a turquoise alpine lake surrounded by mountains", caption: "The Alps" },
  { src: "/images/gallery/kayak.jpg", alt: "Zuhair kayaking on a lake under a blue sky", caption: "Kayaking", wide: true },
  { src: "/images/gallery/night-walk.jpg", alt: "Zuhair leaning on a railing on a lit-up street in Rome at night", caption: "Rome at night" },
  { src: "/videos/umrah.jpg", video: "/videos/umrah.mp4", alt: "Montage from Umrah: Masjid an-Nabawi and its library in Madinah, biking to Quba, the Kaaba and clock tower in Makkah, and feeding a kitten by a fountain", caption: "Umrah: Madinah and Makkah", wide: true },
  { src: "/images/gallery/tennis-court.jpg", alt: "Tennis court on a sunny day", caption: "Tennis" },
  { src: "/images/gallery/butter-chicken.jpg", alt: "A plate of butter chicken with naan that Zuhair cooked", caption: "Cooking" },
  { src: "/videos/train.jpg", video: "/videos/train.mp4", alt: "Clip of Zuhair on the train heading into the Alps", caption: "Making my way to the Alps" },
  { src: "/images/gallery/campfire.jpg", alt: "Toasting marshmallows over a campfire", caption: "Campfire" },
  { src: "/images/gallery/boat.jpg", alt: "Zuhair steering a small boat on Lake Como", caption: "Lake Como" },
  { src: "/images/gallery/soccer.jpg", alt: "Zuhair and a friend on the soccer field", caption: "Soccer" },
  { src: "/images/gallery/amsterdam-canal.jpg", alt: "Zuhair sitting by a canal in Amsterdam", caption: "Amsterdam" },
  { src: "/videos/bike-trail.jpg", video: "/videos/bike-trail.mp4", alt: "Clip of Zuhair biking along a trail", caption: "Bike trail" },
  { src: "/images/gallery/scooter.jpg", alt: "Zuhair leaning on a scooter by a lake", caption: "Lakeside pit stop" },
];
