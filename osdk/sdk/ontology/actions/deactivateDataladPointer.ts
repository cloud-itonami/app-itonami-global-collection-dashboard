import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace deactivateDataladPointer {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    datasetVersion: {
      displayName: 'DatasetVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
    isActive: {
      displayName: 'IsActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    pointerPath: {
      displayName: 'PointerPath';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    remoteUrl: {
      displayName: 'RemoteUrl';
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
   * Sets isActive to false on a datalad pointer, marking it as no longer the active reference for its collection.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly datasetVersion: ActionParam.PrimitiveType<'string'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly pointerPath: ActionParam.PrimitiveType<'string'>;

    readonly remoteUrl: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Sets isActive to false on a datalad pointer, marking it as no longer the active reference for its collection.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: deactivateDataladPointer.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<deactivateDataladPointer.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Sets isActive to false on a datalad pointer, marking it as no longer the active reference for its collection.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"string">} datasetVersion
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} pointerPath
 * @param {ActionParam.PrimitiveType<"string">} remoteUrl
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface deactivateDataladPointer extends ActionDefinition<deactivateDataladPointer.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'deactivateDataladPointer';
    description: 'Sets isActive to false on a datalad pointer, marking it as no longer the active reference for its collection.';
    displayName: 'Deactivate Datalad Pointer';
    modifiedEntities: {
      DataladPointer: {
        created: true;
        modified: false;
      };
    };
    parameters: deactivateDataladPointer.ParamsDefinition;
    rid: 'ri.action.deactivate-datalad-pointer';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'deactivate-datalad-pointer';

    signatures: deactivateDataladPointer.Signatures;
  };
  apiName: 'deactivateDataladPointer';
  type: 'action';
  unsanitizedApiName: 'deactivate-datalad-pointer';
  osdkMetadata: typeof $osdkMetadata;
}

export const deactivateDataladPointer: deactivateDataladPointer = {
  apiName: 'deactivateDataladPointer',
  type: 'action',
  unsanitizedApiName: 'deactivate-datalad-pointer',
  osdkMetadata: $osdkMetadata,
};
