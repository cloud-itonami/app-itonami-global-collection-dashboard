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
  description: "Common governed interface for cloud-itonami/app-itonami-global-collection-dashboard under ADR-2608130100 and ADR-0093.",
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

export const objCollectionRecord = defineObject({
  apiName: "CollectionRecord",
  displayName: "Collection Record",
  pluralDisplayName: "Collection Records",
  description: "A single itonami collection event or batch captured by the Ontology Collector (AWAI-3618), representing the current state of collected data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    collectionName: str(),
    collectionDate: ts(),
    status: str(),
    itemCount: int(),
    isVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objStorageLocation = defineObject({
  apiName: "StorageLocation",
  displayName: "Storage Location",
  pluralDisplayName: "Storage Locations",
  description: "A physical or logical storage location on yataverse.com awai fs where collection data is persisted.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cid: str(),
    locationPath: str(),
    sizeBytes: int(),
    lastSyncedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataladPointer = defineObject({
  apiName: "DataladPointer",
  displayName: "Datalad Pointer",
  pluralDisplayName: "Datalad Pointers",
  description: "A datalad pointer record that maps a collection to its remote data store, used as the only GitHub-committed reference.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pointerPath: str(),
    remoteUrl: str(),
    datasetVersion: str(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDashboardSnapshot = defineObject({
  apiName: "DashboardSnapshot",
  displayName: "Dashboard Snapshot",
  pluralDisplayName: "Dashboard Snapshots",
  description: "A static snapshot of the collection dashboard state rendered in the Tauri dapp frontend.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotTimestamp: ts(),
    totalCollections: int(),
    totalItems: int(),
    isStale: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDataLocationEntry = defineObject({
  apiName: "DataLocationEntry",
  displayName: "Data Location Entry",
  pluralDisplayName: "Data Location Entrys",
  description: "An entry in docs/data-locations.md recording CID-to-location mappings for awai fs data.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    cid: str(),
    locationDescription: str(),
    addedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkCollectionHasStorageLocation = defineLink({
  apiName: "collectionHasStorageLocation",
  one: {
    object: objCollectionRecord,
    metadata: {
      apiName: "storageLocations",
      displayName: "storageLocations",
      pluralDisplayName: "storageLocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objStorageLocation,
    metadata: {
      apiName: "collectionRecord",
      displayName: "collectionRecord",
      pluralDisplayName: "collectionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCollectionHasDataladPointer = defineLink({
  apiName: "collectionHasDataladPointer",
  one: {
    object: objCollectionRecord,
    metadata: {
      apiName: "dataladPointers",
      displayName: "dataladPointers",
      pluralDisplayName: "dataladPointers",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataladPointer,
    metadata: {
      apiName: "collectionRecord",
      displayName: "collectionRecord",
      pluralDisplayName: "collectionRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkStorageLocationHasDataEntry = defineLink({
  apiName: "storageLocationHasDataEntry",
  one: {
    object: objStorageLocation,
    metadata: {
      apiName: "dataEntries",
      displayName: "dataEntries",
      pluralDisplayName: "dataEntries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataLocationEntry,
    metadata: {
      apiName: "storageLocation",
      displayName: "storageLocation",
      pluralDisplayName: "storageLocation",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDashboardSnapshotCoversCollection = defineLink({
  apiName: "dashboardSnapshotCoversCollection",
  one: {
    object: objDashboardSnapshot,
    metadata: {
      apiName: "coveredCollections",
      displayName: "coveredCollections",
      pluralDisplayName: "coveredCollections",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRecord,
    metadata: {
      apiName: "dashboardSnapshot",
      displayName: "dashboardSnapshot",
      pluralDisplayName: "dashboardSnapshot",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionMarkCollectionVerified = defineCreateObjectAction({
  objectType: objCollectionRecord,
  apiName: "mark-collection-verified",
  displayName: "Mark Collection Verified",
  description: "Sets the isVerified flag to true on a collection record, indicating the collection has been reviewed and confirmed complete.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    collectionName: reqStr(),
    collectionDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionArchiveCollection = defineCreateObjectAction({
  objectType: objCollectionRecord,
  apiName: "archive-collection",
  displayName: "Archive Collection",
  description: "Transitions a collection record's status to 'archived' when it is no longer actively maintained.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    collectionName: reqStr(),
    collectionDate: reqTs(),
    status: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRefreshDashboardSnapshot = defineCreateObjectAction({
  objectType: objDashboardSnapshot,
  apiName: "refresh-dashboard-snapshot",
  displayName: "Refresh Dashboard Snapshot",
  description: "Recalculates totalCollections and totalItems on the snapshot and updates the snapshotTimestamp.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotTimestamp: reqTs(),
    totalCollections: reqInt(),
    totalItems: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterDataLocation = defineCreateObjectAction({
  objectType: objDataLocationEntry,
  apiName: "register-data-location",
  displayName: "Register Data Location",
  description: "Adds a new CID-to-location mapping entry to the data locations documentation.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    cid: reqStr(),
    locationDescription: reqStr(),
    addedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionDeactivateDataladPointer = defineCreateObjectAction({
  objectType: objDataladPointer,
  apiName: "deactivate-datalad-pointer",
  displayName: "Deactivate Datalad Pointer",
  description: "Sets isActive to false on a datalad pointer, marking it as no longer the active reference for its collection.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pointerPath: reqStr(),
    remoteUrl: reqStr(),
    datasetVersion: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
