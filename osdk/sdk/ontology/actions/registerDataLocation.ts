import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerDataLocation {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    addedAt: {
      displayName: 'AddedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    cid: {
      displayName: 'Cid';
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
    locationDescription: {
      displayName: 'LocationDescription';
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
   * Adds a new CID-to-location mapping entry to the data locations documentation.
   */
  export interface Params {
    readonly addedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly cid: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly locationDescription: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Adds a new CID-to-location mapping entry to the data locations documentation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerDataLocation.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerDataLocation.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Adds a new CID-to-location mapping entry to the data locations documentation.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} addedAt
 * @param {ActionParam.PrimitiveType<"string">} cid
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} locationDescription
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerDataLocation extends ActionDefinition<registerDataLocation.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerDataLocation';
    description: 'Adds a new CID-to-location mapping entry to the data locations documentation.';
    displayName: 'Register Data Location';
    modifiedEntities: {
      DataLocationEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: registerDataLocation.ParamsDefinition;
    rid: 'ri.action.register-data-location';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-data-location';

    signatures: registerDataLocation.Signatures;
  };
  apiName: 'registerDataLocation';
  type: 'action';
  unsanitizedApiName: 'register-data-location';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerDataLocation: registerDataLocation = {
  apiName: 'registerDataLocation',
  type: 'action',
  unsanitizedApiName: 'register-data-location',
  osdkMetadata: $osdkMetadata,
};
