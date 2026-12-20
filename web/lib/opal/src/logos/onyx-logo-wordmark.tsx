import SvgForaLogo from "@opal/logos/onyx-logo";
import SvgForaWordmark from "@opal/logos/onyx-wordmark";
import { cn } from "@opal/utils";

interface ForaLogoWordmarkProps {
  size?: number;
  className?: string;
}

// # NOTE(@raunakab):
// This ratio is not some random, magical number; it is available on Figma.
const HEIGHT_TO_GAP_RATIO = 5 / 16;

const SvgForaLogoWordmark = ({
  size: height,
  className,
}: ForaLogoWordmarkProps) => {
  const gap = height != null ? height * HEIGHT_TO_GAP_RATIO : undefined;

  return (
    <div
      className={cn(`flex flex-row items-center`, className)}
      style={{ gap }}
    >
      <SvgForaLogo size={height} />
      <SvgForaWordmark size={height} />
    </div>
  );
};
export default SvgForaLogoWordmark;
