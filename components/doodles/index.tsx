import { BuildingDoodle } from "./BuildingDoodle";
import { CircuitChipDoodle } from "./CircuitChipDoodle";
import { LightbulbDoodle } from "./LightbulbDoodle";
import { ReceiptDoodle } from "./ReceiptDoodle";
import { RobotDoodle } from "./RobotDoodle";
import { TaxiDoodle } from "./TaxiDoodle";
import { TrainDoodle } from "./TrainDoodle";
import { WrenchDoodle } from "./WrenchDoodle";

const BY_SLUG: Record<string, React.ComponentType<{ className?: string; decorative?: boolean }>> = {
  opsly: BuildingDoodle,
  "orange-taxi": TaxiDoodle,
  "receipt-verifier": ReceiptDoodle,
  sentinelfl: CircuitChipDoodle,
  foodbridge: LightbulbDoodle,
  "autonomous-rescue-robot": RobotDoodle,
  "animal-detection": TrainDoodle,
};

export function ProjectDoodle({ slug, className }: { slug: string; className?: string }) {
  const Doodle = BY_SLUG[slug] ?? WrenchDoodle;
  return <Doodle className={className} decorative />;
}
