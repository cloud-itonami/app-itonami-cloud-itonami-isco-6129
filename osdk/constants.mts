export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-6129" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-612-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.animalproducerfarmscheduling" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco6129" as const;
export const ONTOLOGY_DISPLAY_NAME = "Animal Producer Farm Scheduling & Logistics Coordination" as const;
export const ONTOLOGY_SUMMARY = "Governor-gated ontology for ISCO-08 6129 (Animal Producers NEC) covering feeding schedules, animal condition checks, crew task scheduling, and feed/supplies procurement coordination — with no animal-t" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/animal-producer-farm-scheduling-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FeedingScheduleRecord": "entityId",
  "AnimalConditionCheckIn": "entityId",
  "CrewTaskAssignment": "entityId",
  "FeedProcurementOrder": "entityId",
  "FarmSafetyOfficerJudgment": "entityId",
  "GovernorAuditLedgerEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "create-feeding-schedule": {
    "objectType": "FeedingScheduleRecord",
    "primaryKey": "entityId"
  },
  "log-animal-condition-check": {
    "objectType": "AnimalConditionCheckIn",
    "primaryKey": "entityId"
  },
  "assign-crew-task": {
    "objectType": "CrewTaskAssignment",
    "primaryKey": "entityId"
  },
  "draft-feed-procurement-order": {
    "objectType": "FeedProcurementOrder",
    "primaryKey": "entityId"
  },
  "record-safety-officer-judgment": {
    "objectType": "FarmSafetyOfficerJudgment",
    "primaryKey": "entityId"
  },
  "append-governor-audit-entry": {
    "objectType": "GovernorAuditLedgerEntry",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
