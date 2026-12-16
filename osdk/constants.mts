export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-ossekai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-ossekai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openossekai" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenOssekai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Open Ossekai Ontology" as const;
export const ONTOLOGY_SUMMARY = "A local-first ontology for cataloging supply-demand arbitrage opportunities and recording consent-based emotional (jocho) assessments with encrypted local storage." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "openOssekaiToRepositoryAnchor",
    "fromObject": "ArbitrageOpportunity",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "openOssekaiToCanonicalParent",
    "fromObject": "ArbitrageOpportunity",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 1 as const;
export const SDK_PACKAGE_NAME = "@itonami/open-ossekai-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ArbitrageOpportunity": "entityId",
  "JochoAssessment": "entityId",
  "PassphraseDerivation": "entityId",
  "ReadCapEntry": "entityId",
  "LocalStoreRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "register-arbitrage-opportunity": {
    "objectType": "ArbitrageOpportunity",
    "primaryKey": "entityId"
  },
  "record-jocho-assessment": {
    "objectType": "JochoAssessment",
    "primaryKey": "entityId"
  },
  "derive-passphrase-key": {
    "objectType": "PassphraseDerivation",
    "primaryKey": "entityId"
  },
  "grant-read-cap": {
    "objectType": "ReadCapEntry",
    "primaryKey": "entityId"
  },
  "persist-local-store-record": {
    "objectType": "LocalStoreRecord",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
