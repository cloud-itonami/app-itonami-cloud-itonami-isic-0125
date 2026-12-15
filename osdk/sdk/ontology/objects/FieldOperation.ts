import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { OrchardBlock } from './OrchardBlock.js';
import type { SupplyProcurement } from './SupplyProcurement.js';
import type { CropYieldRecord } from './CropYieldRecord.js';
import type { GovernorDecision } from './GovernorDecision.js';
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

export namespace FieldOperation {
  export type PropertyKeys =
    | 'blockId'
    | 'completedDate'
    | 'costEstimate'
    | 'createdAt'
    | 'decisionId'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'governorDecision'
    | 'operationId'
    | 'operationType'
    | 'scheduledDate'
    | 'status'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly block: $SingleLinkAccessor<OrchardBlock>;
    readonly governingDecision: $SingleLinkAccessor<GovernorDecision>;
    readonly requiredProcurements: SupplyProcurement.ObjectSet;
    readonly yieldRecords: CropYieldRecord.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'BlockId'
     */
    readonly blockId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompletedDate'
     */
    readonly completedDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CostEstimate'
     */
    readonly costEstimate: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DecisionId'
     */
    readonly decisionId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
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
     *   display name: 'GovernorDecision'
     */
    readonly governorDecision: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'OperationType'
     */
    readonly operationType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduledDate'
     */
    readonly scheduledDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'Status'
     */
    readonly status: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FieldOperation, FieldOperation.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldOperation.Props = keyof FieldOperation.Props,
  > = $Osdk.Instance<FieldOperation, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FieldOperation.Props = keyof FieldOperation.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FieldOperation extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FieldOperation';
  primaryKeyApiName: 'operationId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FieldOperation.ObjectSet;
    props: FieldOperation.Props;
    linksType: FieldOperation.Links;
    strictProps: FieldOperation.StrictProps;
    requiredProps: 'operationId';
    apiName: 'FieldOperation';
    description: 'A scheduled or completed orchard/grove field operation such as pruning, spraying, or harvest, tracked through the governor-gated decision pipeline.';
    displayName: 'Field Operation';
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
      block: $ObjectMetadata.Link<OrchardBlock, false>;
      governingDecision: $ObjectMetadata.Link<GovernorDecision, false>;
      requiredProcurements: $ObjectMetadata.Link<SupplyProcurement, true>;
      yieldRecords: $ObjectMetadata.Link<CropYieldRecord, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'operationId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'BlockId'
       */
      blockId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompletedDate'
       */
      completedDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CostEstimate'
       */
      costEstimate: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DecisionId'
       */
      decisionId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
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
       *   display name: 'GovernorDecision'
       */
      governorDecision: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationType'
       */
      operationType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduledDate'
       */
      scheduledDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'Status'
       */
      status: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.FieldOperation';
    status: 'ACTIVE';
    titleProperty: 'operationId';
    type: 'object';
    visibility: undefined;
  };
}

export const FieldOperation = {
  type: 'object',
  apiName: 'FieldOperation',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'operationId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FieldOperation',
  },
} satisfies FieldOperation & { internalDoNotUseMetadata: { rid: string } } as FieldOperation;
