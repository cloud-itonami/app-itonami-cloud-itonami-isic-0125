export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isic-0125" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isic-012-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.treebushfruitnutorchardops" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsic0125" as const;
export const ONTOLOGY_DISPLAY_NAME = "Berry & Nut Orchard Operations Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for ISIC Rev.4 0125 tree/bush-fruit and nut orchard/grove operations coordination, covering block records, field operations, supply procurement, and governor-gated decision auditing." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/tree-bush-fruit-nut-orchard-ops-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "OrchardBlock": "blockId",
  "FieldOperation": "operationId",
  "SupplyProcurement": "procurementId",
  "GovernorDecision": "decisionId",
  "AuditLedgerEntry": "ledgerEntryId",
  "CropYieldRecord": "yieldRecordId"
} as const;
export const ACTION_BINDINGS = {
  "register-orchard-block": {
    "objectType": "OrchardBlock",
    "primaryKey": "blockId"
  },
  "schedule-field-operation": {
    "objectType": "FieldOperation",
    "primaryKey": "operationId"
  },
  "submit-governor-decision": {
    "objectType": "GovernorDecision",
    "primaryKey": "decisionId"
  },
  "log-procurement-order": {
    "objectType": "SupplyProcurement",
    "primaryKey": "procurementId"
  },
  "append-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "ledgerEntryId"
  },
  "record-crop-yield": {
    "objectType": "CropYieldRecord",
    "primaryKey": "yieldRecordId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
