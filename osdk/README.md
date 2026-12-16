<!-- Auto-generated from osdk/ontology.mts + osdk/ontology.oac.kotoba. Do not hand-edit. -->
# cloud-itonami/app-itonami-global-collection-dashboard — Palantir OSDK & Kotoba OaC

- **Ontology RID**: `ri.ontology.main.ontology.cloud-itonami-app-itonami-global-collection-dash-v1`
- **Display Name**: Itonami Global Collection Dashboard
- **Verification State**: `hypothesis`
- **Canonical Interface**: `gov.DomainGovernedArtifact` (zero local interface duplication)
- **Canonical Parent Target**: `oac.SekaiShushuDomain`
- **Cross-Ontology Links (2)**: `itonamiCollectionDashboardToRepositoryAnchor` -> `gov.RepositoryAnchor`, `itonamiCollectionDashboardToCanonicalParent` -> `oac.SekaiShushuDomain`
- **Indexed Markdown Artifacts**: 2 (`osdk/docs-manifest.oac.kotoba`)

## Local ObjectTypes (6)
- `CollectionRecord` (PK: `entityId`) — A single collection entry tracked by the dashboard, representing a unit of data gathering activity.
- `DashboardSnapshot` (PK: `entityId`) — A point-in-time capture of the global collection state rendered by the Tauri frontend.
- `DataLocationEntry` (PK: `entityId`) — A registered storage location where collection data resides, typically on yataverse.com awai fs.
- `DataladPointer` (PK: `entityId`) — A pointer record stored in the repository that references remote data on yataverse.com awai fs.
- `StorageLocation` (PK: `entityId`) — An abstract representation of a physical or logical storage backend used by the collection pipeline.
- `ValidationDigest` (PK: `entityId`) — A SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE for collection integrity.
