export const REPO_FULL_NAME = "cloud-itonami/app-itonami-global-collection-dashboard" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-global-collection-dash-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.itonamicollectiondashboard" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiGlobalCollectionDashboard" as const;
export const ONTOLOGY_DISPLAY_NAME = "Itonami Collection Dashboard" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking the state of itonami collection activities across the AWAI-3618 Ontology Collector program, including collection records, storage locations, and data provenance pointers." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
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
  "StorageLocation": "entityId",
  "DataladPointer": "entityId",
  "DashboardSnapshot": "entityId",
  "DataLocationEntry": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "mark-collection-verified": {
    "objectType": "CollectionRecord",
    "primaryKey": "entityId"
  },
  "archive-collection": {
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
