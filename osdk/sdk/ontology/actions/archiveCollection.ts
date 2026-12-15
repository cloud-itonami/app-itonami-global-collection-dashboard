import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace archiveCollection {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    collectionDate: {
      displayName: 'CollectionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    collectionName: {
      displayName: 'CollectionName';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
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
    isVerified: {
      displayName: 'IsVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    itemCount: {
      displayName: 'ItemCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    status: {
      displayName: 'Status';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
   * Transitions a collection record's status to 'archived' when it is no longer actively maintained.
   */
  export interface Params {
    readonly collectionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly collectionName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly itemCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly status: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Transitions a collection record's status to 'archived' when it is no longer actively maintained.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: archiveCollection.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<archiveCollection.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Transitions a collection record's status to 'archived' when it is no longer actively maintained.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} collectionDate
 * @param {ActionParam.PrimitiveType<"string">} collectionName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isVerified]
 * @param {ActionParam.PrimitiveType<"integer">} [itemCount]
 * @param {ActionParam.PrimitiveType<"string">} status
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface archiveCollection extends ActionDefinition<archiveCollection.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'archiveCollection';
    description: "Transitions a collection record's status to 'archived' when it is no longer actively maintained.";
    displayName: 'Archive Collection';
    modifiedEntities: {
      CollectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: archiveCollection.ParamsDefinition;
    rid: 'ri.action.archive-collection';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'archive-collection';

    signatures: archiveCollection.Signatures;
  };
  apiName: 'archiveCollection';
  type: 'action';
  unsanitizedApiName: 'archive-collection';
  osdkMetadata: typeof $osdkMetadata;
}

export const archiveCollection: archiveCollection = {
  apiName: 'archiveCollection',
  type: 'action',
  unsanitizedApiName: 'archive-collection',
  osdkMetadata: $osdkMetadata,
};
