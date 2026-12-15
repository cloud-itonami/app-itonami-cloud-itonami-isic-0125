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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isic-0125 under ADR-2608130100 and ADR-0093.",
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

export const objOrchardBlock = defineObject({
  apiName: "OrchardBlock",
  displayName: "Orchard Block Record",
  pluralDisplayName: "Orchard Block Records",
  description: "A physical block or grove section within the orchard/grove managed under ISIC 0125, containing tree/bush-fruit or nut cultivation records.",
  primaryKeyPropertyApiName: "blockId",
  titlePropertyApiName: "blockId",
  implementsInterfaces: interfaceMapping,
  properties: {
    blockId: str(),
    blockName: str(),
    cultivationType: str(),
    primaryCrop: str(),
    areaHectares: dbl(),
    soilType: str(),
    lastInspection: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objFieldOperation = defineObject({
  apiName: "FieldOperation",
  displayName: "Field Operation",
  pluralDisplayName: "Field Operations",
  description: "A scheduled or completed orchard/grove field operation such as pruning, spraying, or harvest, tracked through the governor-gated decision pipeline.",
  primaryKeyPropertyApiName: "operationId",
  titlePropertyApiName: "operationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    operationId: str(),
    operationType: str(),
    scheduledDate: ts(),
    completedDate: ts(),
    costEstimate: dbl(),
    status: str(),
    governorDecision: str(),
    blockId: str(),
    decisionId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objSupplyProcurement = defineObject({
  apiName: "SupplyProcurement",
  displayName: "Supply Procurement Record",
  pluralDisplayName: "Supply Procurement Records",
  description: "A procurement record for inputs needed by orchard/grove operations, such as fertilizers, pesticides, or planting stock.",
  primaryKeyPropertyApiName: "procurementId",
  titlePropertyApiName: "procurementId",
  implementsInterfaces: interfaceMapping,
  properties: {
    procurementId: str(),
    itemDescription: str(),
    quantity: int(),
    unitCost: dbl(),
    orderDate: ts(),
    deliveryDate: ts(),
    isFulfilled: bool(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorDecision = defineObject({
  apiName: "GovernorDecision",
  displayName: "Governor Decision Record",
  pluralDisplayName: "Governor Decision Records",
  description: "An immutable record of a governor-gated decision within the langgraph-clj StateGraph pipeline, capturing the outcome of the intake-advise-govern-decide cycle.",
  primaryKeyPropertyApiName: "decisionId",
  titlePropertyApiName: "decisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    decisionId: str(),
    pipelinePhase: str(),
    decisionOutcome: str(),
    rationale: str(),
    timestamp: ts(),
    isCheckpointed: bool(),
    approvalRequired: bool(),
    ledgerEntryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An append-only entry in the immutable audit ledger maintained by berrynutops.store, ensuring full transparency over all orchard operations decisions.",
  primaryKeyPropertyApiName: "ledgerEntryId",
  titlePropertyApiName: "ledgerEntryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ledgerEntryId: str(),
    entryType: str(),
    payloadHash: str(),
    recordedAt: ts(),
    actorIdentity: str(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objCropYieldRecord = defineObject({
  apiName: "CropYieldRecord",
  displayName: "Crop Yield Record",
  pluralDisplayName: "Crop Yield Records",
  description: "A record of harvested yield from an orchard block, used to track production output and inform future field operation planning.",
  primaryKeyPropertyApiName: "yieldRecordId",
  titlePropertyApiName: "yieldRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    yieldRecordId: str(),
    harvestDate: ts(),
    yieldQuantityKg: dbl(),
    yieldQualityGrade: str(),
    revenueEstimate: dbl(),
    wastePercentage: dbl(),
    operationId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkBlockContainsOperation = defineLink({
  apiName: "blockContainsOperation",
  one: {
    object: objOrchardBlock,
    metadata: {
      apiName: "operations",
      displayName: "operations",
      pluralDisplayName: "operations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "block",
      displayName: "block",
      pluralDisplayName: "block",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "blockId",
});

export const linkOperationRequiresProcurement = defineLink({
  apiName: "operationRequiresProcurement",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "requiredProcurements",
      displayName: "requiredProcurements",
      pluralDisplayName: "requiredProcurements",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objSupplyProcurement,
    metadata: {
      apiName: "supportingOperation",
      displayName: "supportingOperation",
      pluralDisplayName: "supportingOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkOperationProducesYield = defineLink({
  apiName: "operationProducesYield",
  one: {
    object: objFieldOperation,
    metadata: {
      apiName: "yieldRecords",
      displayName: "yieldRecords",
      pluralDisplayName: "yieldRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCropYieldRecord,
    metadata: {
      apiName: "producingOperation",
      displayName: "producingOperation",
      pluralDisplayName: "producingOperation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "operationId",
});

export const linkDecisionGovernsOperation = defineLink({
  apiName: "decisionGovernsOperation",
  one: {
    object: objGovernorDecision,
    metadata: {
      apiName: "governedOperations",
      displayName: "governedOperations",
      pluralDisplayName: "governedOperations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFieldOperation,
    metadata: {
      apiName: "governingDecision",
      displayName: "governingDecision",
      pluralDisplayName: "governingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "decisionId",
});

export const linkLedgerRecordsDecision = defineLink({
  apiName: "ledgerRecordsDecision",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "recordedDecisions",
      displayName: "recordedDecisions",
      pluralDisplayName: "recordedDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorDecision,
    metadata: {
      apiName: "sourceEntry",
      displayName: "sourceEntry",
      pluralDisplayName: "sourceEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ledgerEntryId",
});

export const actionRegisterOrchardBlock = defineCreateObjectAction({
  objectType: objOrchardBlock,
  apiName: "register-orchard-block",
  displayName: "Register Orchard Block",
  description: "Create a new orchard block record in the ontology, establishing a cultivation area for tree/bush-fruit or nut growing under ISIC 0125.",
  status: "active",
  parameterConfiguration: {
    blockId: reqStr(),
    blockName: reqStr(),
    cultivationType: reqStr(),
    primaryCrop: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionScheduleFieldOperation = defineCreateObjectAction({
  objectType: objFieldOperation,
  apiName: "schedule-field-operation",
  displayName: "Schedule Field Operation",
  description: "Create a new field operation (pruning, spraying, harvest, or irrigation) and link it to an orchard block for governor review.",
  status: "active",
  parameterConfiguration: {
    operationId: reqStr(),
    operationType: reqStr(),
    scheduledDate: reqTs(),
    completedDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernorDecision = defineCreateObjectAction({
  objectType: objGovernorDecision,
  apiName: "submit-governor-decision",
  displayName: "Submit Governor Decision",
  description: "Record a governor decision outcome (commit, hold, or reject) for a field operation, capturing the rationale and checkpoint status.",
  status: "active",
  parameterConfiguration: {
    decisionId: reqStr(),
    pipelinePhase: reqStr(),
    decisionOutcome: reqStr(),
    rationale: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionLogProcurementOrder = defineCreateObjectAction({
  objectType: objSupplyProcurement,
  apiName: "log-procurement-order",
  displayName: "Log Procurement Order",
  description: "Record a new supply procurement order for inputs needed by scheduled field operations.",
  status: "active",
  parameterConfiguration: {
    procurementId: reqStr(),
    itemDescription: reqStr(),
    quantity: reqInt(),
    unitCost: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAppendAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "append-audit-entry",
  displayName: "Append Audit Ledger Entry",
  description: "Append an immutable entry to the audit ledger, ensuring full transparency over orchard operations decisions and actions.",
  status: "active",
  parameterConfiguration: {
    ledgerEntryId: reqStr(),
    entryType: reqStr(),
    payloadHash: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordCropYield = defineCreateObjectAction({
  objectType: objCropYieldRecord,
  apiName: "record-crop-yield",
  displayName: "Record Crop Yield",
  description: "Log the yield output from a completed harvest operation, including quantity, quality grade, and revenue estimate.",
  status: "active",
  parameterConfiguration: {
    yieldRecordId: reqStr(),
    harvestDate: reqTs(),
    yieldQuantityKg: reqDbl(),
    yieldQualityGrade: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
