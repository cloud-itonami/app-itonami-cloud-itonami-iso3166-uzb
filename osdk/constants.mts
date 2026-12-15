export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-iso3166-uzb" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-iso3166--v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.uzbmarketentrycompliance" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIso3166Uzb" as const;
export const ONTOLOGY_DISPLAY_NAME = "Uzbekistan Public-Sector Market-Entry & Procurement Compliance" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking business-entity registration, STIR tax identity, and public-procurement eligibility within the Republic of Uzbekistan's regulatory framework." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/uzb-market-entry-compliance-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ItonamiBusinessEntity": "entityId",
  "ItonamiStirTaxRecord": "stirRecordId",
  "ItonamiProcurementTender": "tenderId",
  "ItonamiEligibilityAssessment": "assessmentId",
  "ItonamiStatuteProvision": "provisionId",
  "ItonamiCompliancePhase": "phaseId"
} as const;
export const ACTION_BINDINGS = {
  "register-business-entity": {
    "objectType": "ItonamiBusinessEntity",
    "primaryKey": "entityId"
  },
  "issue-stir-tax-record": {
    "objectType": "ItonamiStirTaxRecord",
    "primaryKey": "stirRecordId"
  },
  "publish-procurement-tender": {
    "objectType": "ItonamiProcurementTender",
    "primaryKey": "tenderId"
  },
  "perform-eligibility-assessment": {
    "objectType": "ItonamiEligibilityAssessment",
    "primaryKey": "assessmentId"
  },
  "advance-compliance-phase": {
    "objectType": "ItonamiCompliancePhase",
    "primaryKey": "phaseId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
