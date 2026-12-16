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

export const objCollectionRecord = defineObject({
  apiName: "CollectionRecord",
  displayName: "Collection Record",
  pluralDisplayName: "Collection Records",
  description: "A single collection entry tracked by the dashboard, representing a unit of data gathering activity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    collectionName: str(),
    collectionStatus: str(),
    itemCount: int(),
    lastUpdated: ts(),
    isVerified: bool(),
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

export const objDashboardSnapshot = defineObject({
  apiName: "DashboardSnapshot",
  displayName: "Dashboard Snapshot",
  pluralDisplayName: "Dashboard Snapshots",
  description: "A point-in-time capture of the global collection state rendered by the Tauri frontend.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    snapshotTimestamp: ts(),
    totalCollections: int(),
    verifiedRatio: dbl(),
    isStale: bool(),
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

export const objDataLocationEntry = defineObject({
  apiName: "DataLocationEntry",
  displayName: "Data Location Entry",
  pluralDisplayName: "Data Location Entrys",
  description: "A registered storage location where collection data resides, typically on yataverse.com awai fs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    locationUri: str(),
    cid: str(),
    registeredAt: ts(),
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

export const objDataladPointer = defineObject({
  apiName: "DataladPointer",
  displayName: "Datalad Pointer",
  pluralDisplayName: "Datalad Pointers",
  description: "A pointer record stored in the repository that references remote data on yataverse.com awai fs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    pointerPath: str(),
    remoteDataset: str(),
    isActive: bool(),
    lastSynced: ts(),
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

export const objStorageLocation = defineObject({
  apiName: "StorageLocation",
  displayName: "Storage Location",
  pluralDisplayName: "Storage Locations",
  description: "An abstract representation of a physical or logical storage backend used by the collection pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    backendType: str(),
    capacityBytes: int(),
    usedBytes: int(),
    isOnline: bool(),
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

export const objValidationDigest = defineObject({
  apiName: "ValidationDigest",
  displayName: "Validation Digest",
  pluralDisplayName: "Validation Digests",
  description: "A SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE for collection integrity.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    digestHash: str(),
    computedAt: ts(),
    isValid: bool(),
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

export const linkCollectionHasDataLocation = defineLink({
  apiName: "collectionHasDataLocation",
  one: {
    object: objCollectionRecord,
    metadata: {
      apiName: "dataLocations",
      displayName: "dataLocations",
      pluralDisplayName: "dataLocations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objDataLocationEntry,
    metadata: {
      apiName: "collectionRecords",
      displayName: "collectionRecords",
      pluralDisplayName: "collectionRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDataLocationPointsToDatalad = defineLink({
  apiName: "dataLocationPointsToDatalad",
  one: {
    object: objDataLocationEntry,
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
      apiName: "dataLocations",
      displayName: "dataLocations",
      pluralDisplayName: "dataLocations",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDataladPointerResolvesStorage = defineLink({
  apiName: "dataladPointerResolvesStorage",
  one: {
    object: objDataladPointer,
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
      apiName: "dataladPointers",
      displayName: "dataladPointers",
      pluralDisplayName: "dataladPointers",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkCollectionValidatedByDigest = defineLink({
  apiName: "collectionValidatedByDigest",
  one: {
    object: objCollectionRecord,
    metadata: {
      apiName: "validationDigests",
      displayName: "validationDigests",
      pluralDisplayName: "validationDigests",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objValidationDigest,
    metadata: {
      apiName: "collectionRecords",
      displayName: "collectionRecords",
      pluralDisplayName: "collectionRecords",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkSnapshotCoversCollection = defineLink({
  apiName: "snapshotCoversCollection",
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
      apiName: "dashboardSnapshots",
      displayName: "dashboardSnapshots",
      pluralDisplayName: "dashboardSnapshots",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkToRepositoryAnchor = defineLink({
  apiName: "itonamiCollectionDashboardToRepositoryAnchor",
  one: {
    object: extRepositoryAnchor as unknown as ObjectType,
    metadata: {
      apiName: "itonamiCollectionDashboardGovernedRecords",
      displayName: "itonamiCollectionDashboardGovernedRecords",
      pluralDisplayName: "itonamiCollectionDashboardGovernedRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRecord,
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
  apiName: "itonamiCollectionDashboardToCanonicalParent",
  one: {
    object: extCanonicalParent as unknown as ObjectType,
    metadata: {
      apiName: "itonamiCollectionDashboardDomainItems",
      displayName: "itonamiCollectionDashboardDomainItems",
      pluralDisplayName: "itonamiCollectionDashboardDomainItems",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objCollectionRecord,
    metadata: {
      apiName: "canonicalDomain",
      displayName: "canonicalDomain",
      pluralDisplayName: "canonicalDomain",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "canonicalTargetId",
});

export const actionArchiveCollection = defineCreateObjectAction({
  objectType: objCollectionRecord,
  apiName: "archive-collection",
  displayName: "Archive Collection",
  description: "Transitions a collection record to archived status, halting further data ingestion.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    collectionName: reqStr(),
    collectionStatus: reqStr(),
    itemCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionMarkCollectionVerified = defineCreateObjectAction({
  objectType: objCollectionRecord,
  apiName: "mark-collection-verified",
  displayName: "Mark Collection Verified",
  description: "Sets the isVerified flag to true after all validation checks pass.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    collectionName: reqStr(),
    collectionStatus: reqStr(),
    itemCount: reqInt(),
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
  description: "Generates a new snapshot capturing the current global collection state.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    snapshotTimestamp: reqTs(),
    totalCollections: reqInt(),
    verifiedRatio: reqDbl(),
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
  description: "Adds a new storage location entry with its CID and egress policy.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    locationUri: reqStr(),
    cid: reqStr(),
    registeredAt: reqTs(),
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
  description: "Marks a datalad pointer as inactive, preventing further remote sync.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    pointerPath: reqStr(),
    remoteDataset: reqStr(),
    isActive: reqBool(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
