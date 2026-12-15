import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace issueStirTaxRecord {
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
      nullable: true;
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
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    stirNumber: {
      displayName: 'StirNumber';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    stirRecordId: {
      displayName: 'StirRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    taxStatus: {
      displayName: 'TaxStatus';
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
    vatRegistered: {
      displayName: 'VatRegistered';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
  };

  /**
   * Record a new STIR tax registration issued by the State Tax Committee.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId?: ActionParam.PrimitiveType<'string'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly stirNumber: ActionParam.PrimitiveType<'string'>;

    readonly stirRecordId: ActionParam.PrimitiveType<'string'>;

    readonly taxStatus: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly vatRegistered?: ActionParam.PrimitiveType<'boolean'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Record a new STIR tax registration issued by the State Tax Committee.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: issueStirTaxRecord.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<issueStirTaxRecord.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Record a new STIR tax registration issued by the State Tax Committee.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityId]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"string">} stirNumber
 * @param {ActionParam.PrimitiveType<"string">} stirRecordId
 * @param {ActionParam.PrimitiveType<"string">} taxStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"boolean">} [vatRegistered]
 */
export interface issueStirTaxRecord extends ActionDefinition<issueStirTaxRecord.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'issueStirTaxRecord';
    description: 'Record a new STIR tax registration issued by the State Tax Committee.';
    displayName: 'Issue STIR Tax Record';
    modifiedEntities: {
      ItonamiStirTaxRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: issueStirTaxRecord.ParamsDefinition;
    rid: 'ri.action.issue-stir-tax-record';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'issue-stir-tax-record';

    signatures: issueStirTaxRecord.Signatures;
  };
  apiName: 'issueStirTaxRecord';
  type: 'action';
  unsanitizedApiName: 'issue-stir-tax-record';
  osdkMetadata: typeof $osdkMetadata;
}

export const issueStirTaxRecord: issueStirTaxRecord = {
  apiName: 'issueStirTaxRecord',
  type: 'action',
  unsanitizedApiName: 'issue-stir-tax-record',
  osdkMetadata: $osdkMetadata,
};
