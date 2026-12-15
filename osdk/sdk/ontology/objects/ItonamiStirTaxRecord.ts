import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ItonamiBusinessEntity } from './ItonamiBusinessEntity.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace ItonamiStirTaxRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'registrationDate'
    | 'stirNumber'
    | 'stirRecordId'
    | 'taxStatus'
    | 'updatedAt'
    | 'validationDigest'
    | 'vatRegistered';

  export interface Links {
    readonly businessEntity: $SingleLinkAccessor<ItonamiBusinessEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegistrationDate'
     */
    readonly registrationDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StirNumber'
     */
    readonly stirNumber: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'StirRecordId'
     */
    readonly stirRecordId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TaxStatus'
     */
    readonly taxStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'VatRegistered'
     */
    readonly vatRegistered: $PropType['boolean'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ItonamiStirTaxRecord, ItonamiStirTaxRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiStirTaxRecord.Props = keyof ItonamiStirTaxRecord.Props,
  > = $Osdk.Instance<ItonamiStirTaxRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiStirTaxRecord.Props = keyof ItonamiStirTaxRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ItonamiStirTaxRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ItonamiStirTaxRecord';
  primaryKeyApiName: 'stirRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ItonamiStirTaxRecord.ObjectSet;
    props: ItonamiStirTaxRecord.Props;
    linksType: ItonamiStirTaxRecord.Links;
    strictProps: ItonamiStirTaxRecord.StrictProps;
    requiredProps: 'stirRecordId';
    apiName: 'ItonamiStirTaxRecord';
    description: 'Taxpayer identification number (STIR) record issued by the State Tax Committee of the Republic of Uzbekistan.';
    displayName: 'STIR Tax Registration';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      businessEntity: $ObjectMetadata.Link<ItonamiBusinessEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'stirRecordId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegistrationDate'
       */
      registrationDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StirNumber'
       */
      stirNumber: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'StirRecordId'
       */
      stirRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TaxStatus'
       */
      taxStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'VatRegistered'
       */
      vatRegistered: $PropertyDef<'boolean', 'nullable', 'single'>;
    };
    rid: 'ri.ItonamiStirTaxRecord';
    status: 'ACTIVE';
    titleProperty: 'stirRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const ItonamiStirTaxRecord = {
  type: 'object',
  apiName: 'ItonamiStirTaxRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'stirRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ItonamiStirTaxRecord',
  },
} satisfies ItonamiStirTaxRecord & { internalDoNotUseMetadata: { rid: string } } as ItonamiStirTaxRecord;
