import { Dither } from "@/components/ui/pixel";
import PixelVortex from "@/components/ui/pixel-vortex";

const Backdrop = () => (
  <div
    aria-hidden
    className="pointer-events-none absolute inset-0 -z-10 overflow-hidden bg-black"
  >
    <PixelVortex />
    <div className="absolute inset-x-0 top-0 h-28 bg-linear-to-b from-black/80 via-black/65 to-transparent" />
    <div className="absolute inset-x-0 bottom-0">
      <Dither id="dither-hero" from="transparent" to="#000" rows={22} />
    </div>
  </div>
);

export default Backdrop;
