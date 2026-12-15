import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ItonamiBusinessEntity } from './ItonamiBusinessEntity.js';
import type { ItonamiEligibilityAssessment } from './ItonamiEligibilityAssessment.js';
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

export namespace ItonamiProcurementTender {
  export type PropertyKeys =
    | 'assessmentId'
    | 'createdAt'
    | 'deadlineDate'
    | 'egressPermitted'
    | 'entityId'
    | 'estimatedValueUzs'
    | 'executionMode'
    | 'governanceStatus'
    | 'procurementMethod'
    | 'publishDate'
    | 'tenderId'
    | 'tenderTitle'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly assessment: $SingleLinkAccessor<ItonamiEligibilityAssessment>;
    readonly businessEntity: $SingleLinkAccessor<ItonamiBusinessEntity>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AssessmentId'
     */
    readonly assessmentId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DeadlineDate'
     */
    readonly deadlineDate: $PropType['timestamp'] | undefined;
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
     *   display name: 'EstimatedValueUzs'
     */
    readonly estimatedValueUzs: $PropType['double'] | undefined;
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
     *   display name: 'ProcurementMethod'
     */
    readonly procurementMethod: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PublishDate'
     */
    readonly publishDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TenderId'
     */
    readonly tenderId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'TenderTitle'
     */
    readonly tenderTitle: $PropType['string'] | undefined;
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
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<ItonamiProcurementTender, ItonamiProcurementTender.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiProcurementTender.Props = keyof ItonamiProcurementTender.Props,
  > = $Osdk.Instance<ItonamiProcurementTender, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ItonamiProcurementTender.Props = keyof ItonamiProcurementTender.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ItonamiProcurementTender extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ItonamiProcurementTender';
  primaryKeyApiName: 'tenderId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ItonamiProcurementTender.ObjectSet;
    props: ItonamiProcurementTender.Props;
    linksType: ItonamiProcurementTender.Links;
    strictProps: ItonamiProcurementTender.StrictProps;
    requiredProps: 'tenderId';
    apiName: 'ItonamiProcurementTender';
    description: 'A public-sector procurement tender published under Decree PP-4544 and tracked on xarid.uzex.uz.';
    displayName: 'Procurement Tender';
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
      assessment: $ObjectMetadata.Link<ItonamiEligibilityAssessment, false>;
      businessEntity: $ObjectMetadata.Link<ItonamiBusinessEntity, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'tenderId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AssessmentId'
       */
      assessmentId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DeadlineDate'
       */
      deadlineDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'EstimatedValueUzs'
       */
      estimatedValueUzs: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'ProcurementMethod'
       */
      procurementMethod: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PublishDate'
       */
      publishDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderId'
       */
      tenderId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TenderTitle'
       */
      tenderTitle: $PropertyDef<'string', 'nullable', 'single'>;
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
    };
    rid: 'ri.ItonamiProcurementTender';
    status: 'ACTIVE';
    titleProperty: 'tenderId';
    type: 'object';
    visibility: undefined;
  };
}

export const ItonamiProcurementTender = {
  type: 'object',
  apiName: 'ItonamiProcurementTender',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'tenderId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ItonamiProcurementTender',
  },
} satisfies ItonamiProcurementTender & { internalDoNotUseMetadata: { rid: string } } as ItonamiProcurementTender;
