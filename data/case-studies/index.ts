import type { CaseStudy } from "./types";
import { opsly } from "./opsly";
import { orangeTaxi } from "./orange-taxi";
import { receiptVerifier } from "./receipt-verifier";
import { sentinelfl } from "./sentinelfl";
import { foodbridge } from "./foodbridge";
import { rescueRobot, animalDetection } from "./robotics";

/** trojan-demo has no case study: there is no published code to describe. */
export const CASE_STUDIES: Record<string, CaseStudy | undefined> = {
  opsly,
  "orange-taxi": orangeTaxi,
  "receipt-verifier": receiptVerifier,
  sentinelfl,
  foodbridge,
  "autonomous-rescue-robot": rescueRobot,
  "animal-detection": animalDetection,
};
