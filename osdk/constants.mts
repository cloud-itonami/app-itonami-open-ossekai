export const REPO_FULL_NAME = "cloud-itonami/app-itonami-open-ossekai" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-open-ossekai-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.openossekaiarbitragejocho" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiOpenOssekai" as const;
export const ONTOLOGY_DISPLAY_NAME = "Open Ossekai Ontology" as const;
export const ONTOLOGY_SUMMARY = "A local-first ontology for recording supply-demand arbitrage opportunities and consent-based emotional (jocho) assessments as sealed, encrypted records within a Tauri desktop/mobile application." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/open-ossekai-arbitrage-jocho-osdk/1" as const;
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
  "LocalStoreRecord": "entityId",
  "ReadCapEntry": "entityId"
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
