import {
  type InterfaceType,
  type ObjectType,
  OntologyEntityTypeEnum,
  defineCreateObjectAction,
  defineLink,
  defineObject,
  importOntologyEntity,
  importSharedPropertyType,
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

// Canonical SharedPropertyTypes imported from com-junkawasaki/west-manifest governance-core (zero local duplication)
export const sptValidationDigest = importSharedPropertyType({
  apiName: "validationDigest",
  packageName: "gov",
  typeHint: "string",
});
export const sptExecutionMode = importSharedPropertyType({
  apiName: "executionMode",
  packageName: "gov",
  typeHint: "string",
});
export const sptEgressPermitted = importSharedPropertyType({
  apiName: "egressPermitted",
  packageName: "gov",
  typeHint: "boolean",
});
export const sptGovernanceStatus = importSharedPropertyType({
  apiName: "governanceStatus",
  packageName: "gov",
  typeHint: "string",
});

// Canonical InterfaceType imported from west-manifest.governance-core
export const extDomainGovernedArtifact = {
  __type: OntologyEntityTypeEnum.INTERFACE_TYPE,
  apiName: "gov.DomainGovernedArtifact",
  displayMetadata: {
    displayName: "DomainGovernedArtifact",
    description: "Canonical governed artifact interface imported from west-manifest governance-core.",
  },
  status: { type: "active" as const },
  extendsInterfaces: [],
  links: [],
  propertiesV2: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
  propertiesV3: {
    "gov.validationDigest": { required: true, sharedPropertyType: sptValidationDigest },
    "gov.executionMode": { required: true, sharedPropertyType: sptExecutionMode },
    "gov.egressPermitted": { required: true, sharedPropertyType: sptEgressPermitted },
    "gov.governanceStatus": { required: true, sharedPropertyType: sptGovernanceStatus },
  },
} as const;
importOntologyEntity(extDomainGovernedArtifact as unknown as Parameters<typeof importOntologyEntity>[0]);

// Canonical parent ObjectTypes imported for cross-ontology defineLink
export const extRepositoryAnchor = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "gov.RepositoryAnchor",
  displayName: "Repository Anchor",
  pluralDisplayName: "Repository Anchors",
  primaryKeyPropertyApiName: "repoId",
  titlePropertyApiName: "repoId",
  properties: [
    { apiName: "repoId", type: "string", displayName: "Repository ID" },
    { apiName: "org", type: "string", displayName: "Owned Organization" },
    { apiName: "verificationState", type: "string", displayName: "Verification State" },
  ],
} as const;
importOntologyEntity(extRepositoryAnchor as unknown as Parameters<typeof importOntologyEntity>[0]);

export const extCanonicalParent = {
  __type: OntologyEntityTypeEnum.OBJECT_TYPE,
  apiName: "oac.SekaiShushuDomain",
  displayName: "Sekai Shushu Domain",
  pluralDisplayName: "Sekai Shushu Domains",
  primaryKeyPropertyApiName: "domainId",
  titlePropertyApiName: "domainId",
  properties: [
    { apiName: "domainId", type: "string", displayName: "Canonical Parent ID" },
    { apiName: "canonicalCode", type: "string", displayName: "Canonical Code" },
  ],
} as const;
importOntologyEntity(extCanonicalParent as unknown as Parameters<typeof importOntologyEntity>[0]);

const interfaceMapping = [
  {
    implements: extDomainGovernedArtifact as unknown as InterfaceType,
    propertyMapping: [
      { interfaceProperty: "gov.validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "gov.executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "gov.egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "gov.governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objArbitrageOpportunity = defineObject({
  apiName: "ArbitrageOpportunity",
  displayName: "Arbitrage Opportunity",
  pluralDisplayName: "Arbitrage Opportunitys",
  description: "A cataloged supply-demand mismatch (arbitrage opportunity) recorded as a public-good artifact.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    supplySide: str(),
    demandSide: str(),
    estimatedMagnitude: dbl(),
    registeredAt: ts(),
    isPublic: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJochoAssessment = defineObject({
  apiName: "JochoAssessment",
  displayName: "Jocho Assessment",
  pluralDisplayName: "Jocho Assessments",
  description: "A sealed, consent-based emotional assessment encrypted with AES-GCM-256 and stored locally.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    authorDid: str(),
    recipientDid: str(),
    jochoIntensity: dbl(),
    assessmentAt: ts(),
    isSealed: bool(),
    encryptionAlgorithm: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPassphraseDerivation = defineObject({
  apiName: "PassphraseDerivation",
  displayName: "Passphrase Derivation",
  pluralDisplayName: "Passphrase Derivations",
  description: "Metadata about PBKDF2-SHA256 passphrase derivation used to wrap encryption keys.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    saltDigest: str(),
    iterationCount: int(),
    derivedAt: ts(),
    isNonExtractable: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReadCapEntry = defineObject({
  apiName: "ReadCapEntry",
  displayName: "Read Cap Entry",
  pluralDisplayName: "Read Cap Entrys",
  description: "An access-control entry governing who may read a sealed jocho assessment.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    grantedToDid: str(),
    grantedAt: ts(),
    isRevoked: bool(),
    scope: str(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objLocalStoreRecord = defineObject({
  apiName: "LocalStoreRecord",
  displayName: "Local Store Record",
  pluralDisplayName: "Local Store Records",
  description: "A record persisted in the device-local store (localStorage key itonami.open-ossekai.v1).",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    storeKey: str(),
    recordType: str(),
    persistedAt: ts(),
    isPersisted: bool(),
    repositoryAnchorId: str(),
    canonicalTargetId: str(),
    ontologyVerificationState: str(),
    validationDigest: { type: "string" as const, sharedPropertyType: sptValidationDigest },
    executionMode: { type: "string" as const, sharedPropertyType: sptExecutionMode },
    egressPermitted: { type: "boolean" as const, sharedPropertyType: sptEgressPermitted },
    governanceStatus: { type: "string" as const, sharedPropertyType: sptGovernanceStatus },
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkJochoAssessmentForOpportunity = defineLink({
  apiName: "jochoAssessmentForOpportunity",
  one: {
    object: objJochoAssessment,
    metadata: {
      apiName: "assessments",
      displayName: "assessments",
      pluralDisplayName: "assessments",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArbitrageOpportunity,
    metadata: {
      apiName: "opportunity",
      displayName: "opportunity",
      pluralDisplayName: "opportunity",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkPassphraseDerivationForJocho = defineLink({
  apiName: "passphraseDerivationForJocho",
  one: {
    object: objPassphraseDerivation,
    metadata: {
      apiName: "derivations",
      displayName: "derivations",
      pluralDisplayName: "derivations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJochoAssessment,
    metadata: {
      apiName: "assessment",
      displayName: "assessment",
      pluralDisplayName: "assessment",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkReadCapForJocho = defineLink({
  apiName: "readCapForJocho",
  one: {
    object: objReadCapEntry,
    metadata: {
      apiName: "readCaps",
      displayName: "readCaps",
      pluralDisplayName: "readCaps",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJochoAssessment,
    metadata: {
      apiName: "assessmentRef3",
      displayName: "assessmentRef3",
      pluralDisplayName: "assessmentRef3",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkLocalStoreRecordForOpportunity = defineLink({
  apiName: "localStoreRecordForOpportunity",
  one: {
    object: objLocalStoreRecord,
    metadata: {
      apiName: "storeRecords",
      displayName: "storeRecords",
      pluralDisplayName: "storeRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArbitrageOpportunity,
    metadata: {
      apiName: "opportunityRef4",
      displayName: "opportunityRef4",
      pluralDisplayName: "opportunityRef4",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "openOssekaiToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "openOssekaiGovernedRecords",
      displayName: "openOssekaiGovernedRecords",
      pluralDisplayName: "openOssekaiGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArbitrageOpportunity,
    metadata: {
      apiName: "repositoryAnchor",
      displayName: "repositoryAnchor",
      pluralDisplayName: "repositoryAnchor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "repositoryAnchorId",
});

export const linkToCanonicalParent = defineLink({
  apiName: "openOssekaiToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "openOssekaiDomainItems",
      displayName: "openOssekaiDomainItems",
      pluralDisplayName: "openOssekaiDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objArbitrageOpportunity,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionRegisterArbitrageOpportunity = defineCreateObjectAction({
  objectType: objArbitrageOpportunity,
  apiName: "register-arbitrage-opportunity",
  displayName: "Register Arbitrage Opportunity",
  description: "Registers a new supply-demand mismatch as a public-good catalog entry.",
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
  description: "Records a consent-based emotional assessment, sealed and encrypted with AES-GCM-256.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    authorDid: reqStr(),
    recipientDid: reqStr(),
    jochoIntensity: reqDbl(),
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
  description: "Derives an encryption key from a passphrase using PBKDF2-SHA256 with 600000 iterations.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    saltDigest: reqStr(),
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
  description: "Grants a DID read permission on a sealed jocho assessment.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    grantedToDid: reqStr(),
    grantedAt: reqTs(),
    isRevoked: reqBool(),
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
  description: "Persists a domain record into the device-local store under the itonami.open-ossekai.v1 key.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    storeKey: reqStr(),
    recordType: reqStr(),
    persistedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
