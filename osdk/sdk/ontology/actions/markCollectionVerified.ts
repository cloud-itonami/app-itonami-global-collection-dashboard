import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace markCollectionVerified {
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
   * Sets the isVerified flag to true on a collection record, indicating the collection has been reviewed and confirmed complete.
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
     * Sets the isVerified flag to true on a collection record, indicating the collection has been reviewed and confirmed complete.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: markCollectionVerified.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<markCollectionVerified.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets the isVerified flag to true on a collection record, indicating the collection has been reviewed and confirmed complete.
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
export interface markCollectionVerified extends ActionDefinition<markCollectionVerified.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'markCollectionVerified';
    description: 'Sets the isVerified flag to true on a collection record, indicating the collection has been reviewed and confirmed complete.';
    displayName: 'Mark Collection Verified';
    modifiedEntities: {
      CollectionRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: markCollectionVerified.ParamsDefinition;
    rid: 'ri.action.mark-collection-verified';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'mark-collection-verified';

    signatures: markCollectionVerified.Signatures;
  };
  apiName: 'markCollectionVerified';
  type: 'action';
  unsanitizedApiName: 'mark-collection-verified';
  osdkMetadata: typeof $osdkMetadata;
}

export const markCollectionVerified: markCollectionVerified = {
  apiName: 'markCollectionVerified',
  type: 'action',
  unsanitizedApiName: 'mark-collection-verified',
  osdkMetadata: $osdkMetadata,
};
