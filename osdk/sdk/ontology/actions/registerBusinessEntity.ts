import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerBusinessEntity {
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
    entityFormCode: {
      displayName: 'EntityFormCode';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    legalNameEn: {
      displayName: 'LegalNameEn';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    legalNameUz: {
      displayName: 'LegalNameUz';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    phaseId: {
      displayName: 'PhaseId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
   * Create a new business entity record reflecting registration via birdarcha.uz.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityFormCode?: ActionParam.PrimitiveType<'string'> | null;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly legalNameEn: ActionParam.PrimitiveType<'string'>;

    readonly legalNameUz: ActionParam.PrimitiveType<'string'>;

    readonly phaseId?: ActionParam.PrimitiveType<'string'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Create a new business entity record reflecting registration via birdarcha.uz.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerBusinessEntity.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerBusinessEntity.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Create a new business entity record reflecting registration via birdarcha.uz.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} [entityFormCode]
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isActive]
 * @param {ActionParam.PrimitiveType<"string">} legalNameEn
 * @param {ActionParam.PrimitiveType<"string">} legalNameUz
 * @param {ActionParam.PrimitiveType<"string">} [phaseId]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerBusinessEntity extends ActionDefinition<registerBusinessEntity.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerBusinessEntity';
    description: 'Create a new business entity record reflecting registration via birdarcha.uz.';
    displayName: 'Register Business Entity';
    modifiedEntities: {
      ItonamiBusinessEntity: {
        created: true;
        modified: false;
      };
    };
    parameters: registerBusinessEntity.ParamsDefinition;
    rid: 'ri.action.register-business-entity';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-business-entity';

    signatures: registerBusinessEntity.Signatures;
  };
  apiName: 'registerBusinessEntity';
  type: 'action';
  unsanitizedApiName: 'register-business-entity';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerBusinessEntity: registerBusinessEntity = {
  apiName: 'registerBusinessEntity',
  type: 'action',
  unsanitizedApiName: 'register-business-entity',
  osdkMetadata: $osdkMetadata,
};
