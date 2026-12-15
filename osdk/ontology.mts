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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-iso3166-uzb under ADR-2608130100 and ADR-0093.",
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

export const objItonamiBusinessEntity = defineObject({
  apiName: "ItonamiBusinessEntity",
  displayName: "Business Entity",
  pluralDisplayName: "Business Entitys",
  description: "A legal business entity registered in Uzbekistan via the birdarcha.uz single-window portal.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    legalNameUz: str(),
    legalNameEn: str(),
    registrationDate: ts(),
    entityFormCode: str(),
    isActive: bool(),
    phaseId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objItonamiStirTaxRecord = defineObject({
  apiName: "ItonamiStirTaxRecord",
  displayName: "STIR Tax Registration",
  pluralDisplayName: "STIR Tax Registrations",
  description: "Taxpayer identification number (STIR) record issued by the State Tax Committee of the Republic of Uzbekistan.",
  primaryKeyPropertyApiName: "stirRecordId",
  titlePropertyApiName: "stirRecordId",
  implementsInterfaces: interfaceMapping,
  properties: {
    stirRecordId: str(),
    stirNumber: str(),
    registrationDate: ts(),
    taxStatus: str(),
    vatRegistered: bool(),
    entityId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objItonamiProcurementTender = defineObject({
  apiName: "ItonamiProcurementTender",
  displayName: "Procurement Tender",
  pluralDisplayName: "Procurement Tenders",
  description: "A public-sector procurement tender published under Decree PP-4544 and tracked on xarid.uzex.uz.",
  primaryKeyPropertyApiName: "tenderId",
  titlePropertyApiName: "tenderId",
  implementsInterfaces: interfaceMapping,
  properties: {
    tenderId: str(),
    tenderTitle: str(),
    publishDate: ts(),
    deadlineDate: ts(),
    estimatedValueUzs: dbl(),
    procurementMethod: str(),
    entityId: str(),
    assessmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objItonamiEligibilityAssessment = defineObject({
  apiName: "ItonamiEligibilityAssessment",
  displayName: "Eligibility Assessment",
  pluralDisplayName: "Eligibility Assessments",
  description: "An assessment of whether a business entity meets procurement eligibility requirements under PP-4544.",
  primaryKeyPropertyApiName: "assessmentId",
  titlePropertyApiName: "assessmentId",
  implementsInterfaces: interfaceMapping,
  properties: {
    assessmentId: str(),
    assessmentDate: ts(),
    isEligible: bool(),
    disqualificationReasons: str(),
    confidenceScore: dbl(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objItonamiStatuteProvision = defineObject({
  apiName: "ItonamiStatuteProvision",
  displayName: "Statute Provision",
  pluralDisplayName: "Statute Provisions",
  description: "A specific legal provision from Uzbek law relevant to market-entry or procurement compliance.",
  primaryKeyPropertyApiName: "provisionId",
  titlePropertyApiName: "provisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    provisionId: str(),
    lawTitle: str(),
    articleNumber: str(),
    effectiveDate: ts(),
    amendmentStatus: str(),
    assessmentId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objItonamiCompliancePhase = defineObject({
  apiName: "ItonamiCompliancePhase",
  displayName: "Compliance Phase",
  pluralDisplayName: "Compliance Phases",
  description: "A phase in the market-entry compliance workflow for a business entity.",
  primaryKeyPropertyApiName: "phaseId",
  titlePropertyApiName: "phaseId",
  implementsInterfaces: interfaceMapping,
  properties: {
    phaseId: str(),
    phaseName: str(),
    status: str(),
    startedAt: ts(),
    completedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkHasStirTaxRecord = defineLink({
  apiName: "hasStirTaxRecord",
  one: {
    object: objItonamiBusinessEntity,
    metadata: {
      apiName: "stirRecords",
      displayName: "stirRecords",
      pluralDisplayName: "stirRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItonamiStirTaxRecord,
    metadata: {
      apiName: "businessEntity",
      displayName: "businessEntity",
      pluralDisplayName: "businessEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkParticipatesInTender = defineLink({
  apiName: "participatesInTender",
  one: {
    object: objItonamiBusinessEntity,
    metadata: {
      apiName: "tenderParticipations",
      displayName: "tenderParticipations",
      pluralDisplayName: "tenderParticipations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItonamiProcurementTender,
    metadata: {
      apiName: "businessEntity",
      displayName: "businessEntity",
      pluralDisplayName: "businessEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAssessesEligibilityFor = defineLink({
  apiName: "assessesEligibilityFor",
  one: {
    object: objItonamiEligibilityAssessment,
    metadata: {
      apiName: "assessedTenders",
      displayName: "assessedTenders",
      pluralDisplayName: "assessedTenders",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItonamiProcurementTender,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkGovernedByProvision = defineLink({
  apiName: "governedByProvision",
  one: {
    object: objItonamiEligibilityAssessment,
    metadata: {
      apiName: "governingProvisions",
      displayName: "governingProvisions",
      pluralDisplayName: "governingProvisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItonamiStatuteProvision,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "assessmentId",
});

export const linkTracksPhaseFor = defineLink({
  apiName: "tracksPhaseFor",
  one: {
    object: objItonamiCompliancePhase,
    metadata: {
      apiName: "phases",
      displayName: "phases",
      pluralDisplayName: "phases",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objItonamiBusinessEntity,
    metadata: {
      apiName: "businessEntity",
      displayName: "businessEntity",
      pluralDisplayName: "businessEntity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "phaseId",
});

export const actionRegisterBusinessEntity = defineCreateObjectAction({
  objectType: objItonamiBusinessEntity,
  apiName: "register-business-entity",
  displayName: "Register Business Entity",
  description: "Create a new business entity record reflecting registration via birdarcha.uz.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    legalNameUz: reqStr(),
    legalNameEn: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionIssueStirTaxRecord = defineCreateObjectAction({
  objectType: objItonamiStirTaxRecord,
  apiName: "issue-stir-tax-record",
  displayName: "Issue STIR Tax Record",
  description: "Record a new STIR tax registration issued by the State Tax Committee.",
  status: "active",
  parameterConfiguration: {
    stirRecordId: reqStr(),
    stirNumber: reqStr(),
    registrationDate: reqTs(),
    taxStatus: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPublishProcurementTender = defineCreateObjectAction({
  objectType: objItonamiProcurementTender,
  apiName: "publish-procurement-tender",
  displayName: "Publish Procurement Tender",
  description: "Register a new public-sector procurement tender published on xarid.uzex.uz.",
  status: "active",
  parameterConfiguration: {
    tenderId: reqStr(),
    tenderTitle: reqStr(),
    publishDate: reqTs(),
    deadlineDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPerformEligibilityAssessment = defineCreateObjectAction({
  objectType: objItonamiEligibilityAssessment,
  apiName: "perform-eligibility-assessment",
  displayName: "Perform Eligibility Assessment",
  description: "Evaluate whether a business entity is eligible to participate in a procurement tender.",
  status: "active",
  parameterConfiguration: {
    assessmentId: reqStr(),
    assessmentDate: reqTs(),
    isEligible: reqBool(),
    disqualificationReasons: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionAdvanceCompliancePhase = defineCreateObjectAction({
  objectType: objItonamiCompliancePhase,
  apiName: "advance-compliance-phase",
  displayName: "Advance Compliance Phase",
  description: "Transition a compliance phase to the next status (in-progress to completed or blocked).",
  status: "active",
  parameterConfiguration: {
    phaseId: reqStr(),
    phaseName: reqStr(),
    status: reqStr(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
