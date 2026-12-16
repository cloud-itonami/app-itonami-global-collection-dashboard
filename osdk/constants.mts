export const REPO_FULL_NAME = "cloud-itonami/app-itonami-global-collection-dashboard" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-global-collection-dash-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicollectiondashboard" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGlobalCollectionDashboard" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Global Collection Dashboard" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking, verifying, and visualizing the global collection status of the itonami dapp across distributed storage locations." as const;
export const INTERFACE_API_NAME = "gov.DomainGovernedArtifact" as const;
export const CROSS_ONTOLOGY_MODE = true as const;
export const ONTOLOGY_VERIFICATION_STATE = "hypothesis" as const;
export const CANONICAL_PARENT_OBJECT = "oac.SekaiShushuDomain" as const;
export const CANONICAL_PARENT_INTERFACE = "gov.DomainGovernedArtifact" as const;
export const IMPORTED_ONTOLOGY_REFS = ["west-manifest.governance-core (gov.DomainGovernedArtifact, gov.RepositoryAnchor)","itonami.oac.keisan.shushu (oac.SekaiShushuDomain)"] as const;
export const CROSS_ONTOLOGY_LINKS = [
  {
    "apiName": "itonamiCollectionDashboardToRepositoryAnchor",
    "fromObject": "CollectionRecord",
    "targetObject": "gov.RepositoryAnchor",
    "targetOntology": "west-manifest.governance-core",
    "foreignKey": "repositoryAnchorId"
  },
  {
    "apiName": "itonamiCollectionDashboardToCanonicalParent",
    "fromObject": "CollectionRecord",
    "targetObject": "oac.SekaiShushuDomain",
    "targetOntology": "itonami.oac.keisan.shushu",
    "foreignKey": "canonicalTargetId"
  }
] as const;
export const MD_DOCS_INDEXED = 2 as const;
export const SDK_PACKAGE_NAME = "@itonami/itonami-collection-dashboard-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "CollectionRecord": "entityId",
  "DashboardSnapshot": "entityId",
  "DataLocationEntry": "entityId",
  "DataladPointer": "entityId",
  "StorageLocation": "entityId",
  "ValidationDigest": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "archive-collection": {
    "objectType": "CollectionRecord",
    "primaryKey": "entityId"
  },
  "mark-collection-verified": {
    "objectType": "CollectionRecord",
    "primaryKey": "entityId"
  },
  "refresh-dashboard-snapshot": {
    "objectType": "DashboardSnapshot",
    "primaryKey": "entityId"
  },
  "register-data-location": {
    "objectType": "DataLocationEntry",
    "primaryKey": "entityId"
  },
  "deactivate-datalad-pointer": {
    "objectType": "DataladPointer",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
