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
  description: "Common governed interface for cloud-itonami/app-itonami-open-ossekai under ADR-2608130100 and ADR-0093.",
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

export const objArbitrageOpportunity = defineObject({
  apiName: "ArbitrageOpportunity",
  displayName: "Arbitrage Opportunity",
  pluralDisplayName: "Arbitrage Opportunitys",
  description: "A recorded supply-demand mismatch (arbitrage opportunity) catalogued as a public-good artifact within the Ossekai domain.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    supplySide: str(),
    demandSide: str(),
    registeredAt: ts(),
    isPublic: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJochoAssessment = defineObject({
  apiName: "JochoAssessment",
  displayName: "Jocho Assessment",
  pluralDisplayName: "Jocho Assessments",
  description: "A sealed, AES-GCM-256 encrypted emotional assessment recorded with the author's explicit consent.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorDid: str(),
    recipientDid: str(),
    recordedAt: ts(),
    isSealed: bool(),
    encryptionAlgorithm: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPassphraseDerivation = defineObject({
  apiName: "PassphraseDerivation",
  displayName: "Passphrase Derivation",
  pluralDisplayName: "Passphrase Derivations",
  description: "Metadata about the PBKDF2-SHA256 key derivation process used to protect sealed jocho assessments.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    salt: str(),
    iterationCount: int(),
    derivedAt: ts(),
    isNonExtractable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLocalStoreRecord = defineObject({
  apiName: "LocalStoreRecord",
  displayName: "Local Store Record",
  pluralDisplayName: "Local Store Records",
  description: "A record persisted in the device-local storage under the itonami.open-ossekai.v1 key.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storageKey: str(),
    collectionName: str(),
    lastModifiedAt: ts(),
    isPersisted: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReadCapEntry = defineObject({
  apiName: "ReadCapEntry",
  displayName: "Read Cap Entry",
  pluralDisplayName: "Read Cap Entrys",
  description: "An entry in the read-cap list determining which DIDs may access a sealed jocho assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    did: str(),
    role: str(),
    grantedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkArbitrageHasJochoAssessment = defineLink({
  apiName: "arbitrageHasJochoAssessment",
  one: {
    object: objArbitrageOpportunity,
    metadata: {
      apiName: "jochoAssessments",
      displayName: "jochoAssessments",
      pluralDisplayName: "jochoAssessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJochoAssessment,
    metadata: {
      apiName: "arbitrageOpportunity",
      displayName: "arbitrageOpportunity",
      pluralDisplayName: "arbitrageOpportunity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJochoAssessmentHasReadCap = defineLink({
  apiName: "jochoAssessmentHasReadCap",
  one: {
    object: objJochoAssessment,
    metadata: {
      apiName: "readCapEntries",
      displayName: "readCapEntries",
      pluralDisplayName: "readCapEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReadCapEntry,
    metadata: {
      apiName: "jochoAssessment",
      displayName: "jochoAssessment",
      pluralDisplayName: "jochoAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJochoAssessmentHasPassphraseDerivation = defineLink({
  apiName: "jochoAssessmentHasPassphraseDerivation",
  one: {
    object: objJochoAssessment,
    metadata: {
      apiName: "passphraseDerivation",
      displayName: "passphraseDerivation",
      pluralDisplayName: "passphraseDerivation",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPassphraseDerivation,
    metadata: {
      apiName: "jochoAssessments",
      displayName: "jochoAssessments",
      pluralDisplayName: "jochoAssessments",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkArbitrageOpportunityHasLocalRecord = defineLink({
  apiName: "arbitrageOpportunityHasLocalRecord",
  one: {
    object: objArbitrageOpportunity,
    metadata: {
      apiName: "localRecords",
      displayName: "localRecords",
      pluralDisplayName: "localRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLocalStoreRecord,
    metadata: {
      apiName: "arbitrageOpportunity",
      displayName: "arbitrageOpportunity",
      pluralDisplayName: "arbitrageOpportunity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkJochoAssessmentHasLocalRecord = defineLink({
  apiName: "jochoAssessmentHasLocalRecord",
  one: {
    object: objJochoAssessment,
    metadata: {
      apiName: "localRecords",
      displayName: "localRecords",
      pluralDisplayName: "localRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objLocalStoreRecord,
    metadata: {
      apiName: "jochoAssessment",
      displayName: "jochoAssessment",
      pluralDisplayName: "jochoAssessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionRegisterArbitrageOpportunity = defineCreateObjectAction({
  objectType: objArbitrageOpportunity,
  apiName: "register-arbitrage-opportunity",
  displayName: "Register Arbitrage Opportunity",
  description: "Registers a new supply-demand mismatch as a public-good catalog entry in the local store.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    supplySide: reqStr(),
    demandSide: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordJochoAssessment = defineCreateObjectAction({
  objectType: objJochoAssessment,
  apiName: "record-jocho-assessment",
  displayName: "Record Jocho Assessment",
  description: "Records an emotional assessment as a sealed, AES-GCM-256 encrypted entry with the author's explicit consent.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorDid: reqStr(),
    recipientDid: reqStr(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDerivePassphraseKey = defineCreateObjectAction({
  objectType: objPassphraseDerivation,
  apiName: "derive-passphrase-key",
  displayName: "Derive Passphrase Key",
  description: "Derives a non-extractable encryption key from a user-supplied passphrase using PBKDF2-SHA256 with 600000 iterations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    salt: reqStr(),
    iterationCount: reqInt(),
    derivedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionGrantReadCap = defineCreateObjectAction({
  objectType: objReadCapEntry,
  apiName: "grant-read-cap",
  displayName: "Grant Read Cap",
  description: "Adds a DID to the read-cap list of a sealed jocho assessment, authorizing that DID to decrypt and read the record.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    did: reqStr(),
    role: reqStr(),
    grantedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionPersistLocalStoreRecord = defineCreateObjectAction({
  objectType: objLocalStoreRecord,
  apiName: "persist-local-store-record",
  displayName: "Persist Local Store Record",
  description: "Persists a domain record to device-local storage under the itonami.open-ossekai.v1 key, displaying an error if persistence fails.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storageKey: reqStr(),
    collectionName: reqStr(),
    lastModifiedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
