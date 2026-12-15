import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace refreshDashboardSnapshot {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entityId: {
      displayName: 'EntityId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isStale: {
      displayName: 'IsStale';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    snapshotTimestamp: {
      displayName: 'SnapshotTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    totalCollections: {
      displayName: 'TotalCollections';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    totalItems: {
      displayName: 'TotalItems';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Recalculates totalCollections and totalItems on the snapshot and updates the snapshotTimestamp.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isStale?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly snapshotTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly totalCollections: ActionParam.PrimitiveType<'integer'>;

    readonly totalItems: ActionParam.PrimitiveType<'integer'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Recalculates totalCollections and totalItems on the snapshot and updates the snapshotTimestamp.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: refreshDashboardSnapshot.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<refreshDashboardSnapshot.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Recalculates totalCollections and totalItems on the snapshot and updates the snapshotTimestamp.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isStale]
 * @param {ActionParam.PrimitiveType<"timestamp">} snapshotTimestamp
 * @param {ActionParam.PrimitiveType<"integer">} totalCollections
 * @param {ActionParam.PrimitiveType<"integer">} totalItems
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface refreshDashboardSnapshot extends ActionDefinition<refreshDashboardSnapshot.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'refreshDashboardSnapshot';
    description: 'Recalculates totalCollections and totalItems on the snapshot and updates the snapshotTimestamp.';
    displayName: 'Refresh Dashboard Snapshot';
    modifiedEntities: {
      DashboardSnapshot: {
        created: true;
        modified: false;
      };
    };
    parameters: refreshDashboardSnapshot.ParamsDefinition;
    rid: 'ri.action.refresh-dashboard-snapshot';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'refresh-dashboard-snapshot';

    signatures: refreshDashboardSnapshot.Signatures;
  };
  apiName: 'refreshDashboardSnapshot';
  type: 'action';
  unsanitizedApiName: 'refresh-dashboard-snapshot';
  osdkMetadata: typeof $osdkMetadata;
}

export const refreshDashboardSnapshot: refreshDashboardSnapshot = {
  apiName: 'refreshDashboardSnapshot',
  type: 'action',
  unsanitizedApiName: 'refresh-dashboard-snapshot',
  osdkMetadata: $osdkMetadata,
};
