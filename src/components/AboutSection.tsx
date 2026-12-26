import SectionHeading from "./SectionHeading";
import PhotoCarousel from "./PhotoCarousel";
import { about } from "@/data/about";

const hobbies = ["Basketball", "Tennis", "Soccer", "Gym", "Reading", "Cooking", "Camping", "Travel", "Family & friends"];

export default function AboutSection() {
  return (
    <section id="off-the-clock" className="section">
      <div className="container-main">
        <div className="grid lg:grid-cols-[1fr_1fr] gap-0 lg:gap-16 items-end mb-10">
          <SectionHeading index="06" label="Off the clock" title={about.heading} />
          <div className="-mt-6 sm:-mt-10 lg:mt-0 lg:mb-14">
            {about.paragraphs.map((p) => (
              <p key={p} className="text-base sm:text-lg text-fg-muted leading-relaxed mb-3">
                {p}
              </p>
            ))}
            <div className="flex flex-wrap gap-2 mt-4">
              {hobbies.map((h) => (
                <span key={h} className="tag">
                  {h}
                </span>
              ))}
            </div>
          </div>
        </div>
        <PhotoCarousel />
      </div>
    </section>
  );
}
