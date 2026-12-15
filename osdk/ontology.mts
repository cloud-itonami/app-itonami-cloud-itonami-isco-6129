import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-6129 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objFeedingScheduleRecord = defineObject({
  apiName: "FeedingScheduleRecord",
  displayName: "Feeding Schedule Record",
  pluralDisplayName: "Feeding Schedule Records",
  description: "A scheduled feeding event for a pen or barn, tracking timing, feed type, and completion status.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    scheduleDate: ts(),
    feedType: str(),
    penIdentifier: str(),
    completed: bool(),
    quantityKg: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAnimalConditionCheckIn = defineObject({
  apiName: "AnimalConditionCheckIn",
  displayName: "Animal Condition Check-In",
  pluralDisplayName: "Animal Condition Check-Ins",
  description: "A logged observation of animal condition (body score, mobility, appetite) — read-only record, never a treatment decision.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checkTimestamp: ts(),
    bodyConditionScore: int(),
    mobilityFlag: bool(),
    appetiteLevel: str(),
    observerId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCrewTaskAssignment = defineObject({
  apiName: "CrewTaskAssignment",
  displayName: "Crew Task Assignment",
  pluralDisplayName: "Crew Task Assignments",
  description: "An assignment of a specific task to a crew member within the farm scheduling system.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    crewMemberId: str(),
    taskType: str(),
    assignedDate: ts(),
    priorityLevel: int(),
    status: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFeedProcurementOrder = defineObject({
  apiName: "FeedProcurementOrder",
  displayName: "Feed Procurement Order",
  pluralDisplayName: "Feed Procurement Orders",
  description: "A procurement order for feed or supplies, tracking supplier, quantity, and delivery coordination.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    supplierName: str(),
    orderDate: ts(),
    expectedDeliveryDate: ts(),
    totalCostYen: dbl(),
    orderStatus: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFarmSafetyOfficerJudgment = defineObject({
  apiName: "FarmSafetyOfficerJudgment",
  displayName: "Farm Safety Officer Judgment",
  pluralDisplayName: "Farm Safety Officer Judgments",
  description: "A record of a safety officer's judgment or override — immutable from the scheduling robot's perspective.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    officerId: str(),
    judgmentTimestamp: ts(),
    judgmentText: str(),
    overrideActive: bool(),
    scopeCategory: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorAuditLedgerEntry = defineObject({
  apiName: "GovernorAuditLedgerEntry",
  displayName: "Governor Audit Ledger Entry",
  pluralDisplayName: "Governor Audit Ledger Entrys",
  description: "An immutable audit entry in the governor-gated actor's ledger, recording every automated action taken.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionTimestamp: ts(),
    actionType: str(),
    governorApproval: bool(),
    actorIdentity: str(),
    rejectionReason: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkFeedingScheduleForPen = defineLink({
  apiName: "feedingScheduleForPen",
  one: {
    object: objFeedingScheduleRecord,
    metadata: {
      apiName: "conditionChecks",
      displayName: "conditionChecks",
      pluralDisplayName: "conditionChecks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objAnimalConditionCheckIn,
    metadata: {
      apiName: "scheduleRecord",
      displayName: "scheduleRecord",
      pluralDisplayName: "scheduleRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkTaskAssignedToCrewMember = defineLink({
  apiName: "taskAssignedToCrewMember",
  one: {
    object: objCrewTaskAssignment,
    metadata: {
      apiName: "relatedSchedules",
      displayName: "relatedSchedules",
      pluralDisplayName: "relatedSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedingScheduleRecord,
    metadata: {
      apiName: "taskAssignment",
      displayName: "taskAssignment",
      pluralDisplayName: "taskAssignment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkProcurementCoversFeeding = defineLink({
  apiName: "procurementCoversFeeding",
  one: {
    object: objFeedProcurementOrder,
    metadata: {
      apiName: "coveredSchedules",
      displayName: "coveredSchedules",
      pluralDisplayName: "coveredSchedules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFeedingScheduleRecord,
    metadata: {
      apiName: "procurementOrder",
      displayName: "procurementOrder",
      pluralDisplayName: "procurementOrder",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSafetyOverrideGatesScheduling = defineLink({
  apiName: "safetyOverrideGatesScheduling",
  one: {
    object: objFarmSafetyOfficerJudgment,
    metadata: {
      apiName: "gatedTasks",
      displayName: "gatedTasks",
      pluralDisplayName: "gatedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewTaskAssignment,
    metadata: {
      apiName: "governingJudgment",
      displayName: "governingJudgment",
      pluralDisplayName: "governingJudgment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerTracksAction = defineLink({
  apiName: "auditLedgerTracksAction",
  one: {
    object: objGovernorAuditLedgerEntry,
    metadata: {
      apiName: "auditedTasks",
      displayName: "auditedTasks",
      pluralDisplayName: "auditedTasks",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCrewTaskAssignment,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionCreateFeedingSchedule = defineCreateObjectAction({
  objectType: objFeedingScheduleRecord,
  apiName: "create-feeding-schedule",
  displayName: "Create Feeding Schedule",
  description: "Creates a new feeding schedule record for a pen or barn section, gated by the husbandry-governor.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    scheduleDate: reqTs(),
    feedType: reqStr(),
    penIdentifier: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogAnimalConditionCheck = defineCreateObjectAction({
  objectType: objAnimalConditionCheckIn,
  apiName: "log-animal-condition-check",
  displayName: "Log Animal Condition Check-In",
  description: "Records an animal condition observation. This action never triggers treatment or welfare decisions.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checkTimestamp: reqTs(),
    bodyConditionScore: reqInt(),
    mobilityFlag: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAssignCrewTask = defineCreateObjectAction({
  objectType: objCrewTaskAssignment,
  apiName: "assign-crew-task",
  displayName: "Assign Crew Task",
  description: "Assigns a scheduling or logistics task to a crew member, subject to governor approval and any active safety-officer overrides.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    crewMemberId: reqStr(),
    taskType: reqStr(),
    assignedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDraftFeedProcurementOrder = defineCreateObjectAction({
  objectType: objFeedProcurementOrder,
  apiName: "draft-feed-procurement-order",
  displayName: "Draft Feed Procurement Order",
  description: "Creates a draft procurement order for feed or supplies based on schedule requirements. Never auto-submits.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    supplierName: reqStr(),
    orderDate: reqTs(),
    expectedDeliveryDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordSafetyOfficerJudgment = defineCreateObjectAction({
  objectType: objFarmSafetyOfficerJudgment,
  apiName: "record-safety-officer-judgment",
  displayName: "Record Safety Officer Judgment",
  description: "Records a safety officer's judgment. This is a human-only action; the scheduling robot cannot create or modify it.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    officerId: reqStr(),
    judgmentTimestamp: reqTs(),
    judgmentText: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendGovernorAuditEntry = defineCreateObjectAction({
  objectType: objGovernorAuditLedgerEntry,
  apiName: "append-governor-audit-entry",
  displayName: "Append Governor Audit Entry",
  description: "Appends an immutable audit entry to the governor ledger for any automated action taken by the scheduling robot.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionTimestamp: reqTs(),
    actionType: reqStr(),
    governorApproval: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
