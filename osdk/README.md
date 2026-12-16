<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-open-ossekai — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-open-ossekai-v1`
- **Display Name**: Open Ossekai Ontology
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `openOssekaiToRepositoryAnchor` -> `gov.RepositoryAnchor`, `openOssekaiToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 1 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (5)
- `ArbitrageOpportunity` (PK: `entityId`) — A cataloged supply-demand mismatch (arbitrage opportunity) recorded as a public-good artifact.
- `JochoAssessment` (PK: `entityId`) — A sealed, consent-based emotional assessment encrypted with AES-GCM-256 and stored locally.
- `PassphraseDerivation` (PK: `entityId`) — Metadata about PBKDF2-SHA256 passphrase derivation used to wrap encryption keys.
- `ReadCapEntry` (PK: `entityId`) — An access-control entry governing who may read a sealed jocho assessment.
- `LocalStoreRecord` (PK: `entityId`) — A record persisted in the device-local store (localStorage key itonami.open-ossekai.v1).
