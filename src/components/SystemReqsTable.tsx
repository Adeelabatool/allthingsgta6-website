import { Link } from "@tanstack/react-router";
import { GuideTable } from "@/components/GuideBody";

const CONSOLES = {
  head: ["Console", "Picture", "Frame rate", "Free space needed"],
  rows: [
    ["PS5", "1440p, upscaled to 4K", "30 fps", "212 GB"],
    ["PS5 Pro", "1440p, upscaled to 4K with sharper PSSR", "30 fps", "212 GB"],
    ["Xbox Series X", "1440p, upscaled to 4K", "30 fps", "Up to 212 GB"],
    ["Xbox Series S", "720p, upscaled to 1080p", "30 fps", "Up to 212 GB"],
  ],
};

/** How GTA 6 runs on each console, plus the PC status in one line. */
export function SystemReqsTable() {
  return (
    <div>
      <GuideTable table={CONSOLES} />
      <p className="mt-4 text-foreground/90">
        You can also stream it on Xbox One and some Samsung TVs. There's no PC version, and Rockstar
        hasn't published PC requirements.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link to="/gta-6-platforms" className="chip chip-hot">
          Compare consoles →
        </Link>
        <Link to="/system-requirements" className="chip">
          GTA 6 on PC →
        </Link>
      </div>
    </div>
  );
}
