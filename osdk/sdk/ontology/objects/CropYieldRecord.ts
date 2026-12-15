import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FieldOperation } from './FieldOperation.js';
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

export namespace CropYieldRecord {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'harvestDate'
    | 'operationId'
    | 'revenueEstimate'
    | 'updatedAt'
    | 'validationDigest'
    | 'wastePercentage'
    | 'yieldQualityGrade'
    | 'yieldQuantityKg'
    | 'yieldRecordId';

  export interface Links {
    readonly producingOperation: $SingleLinkAccessor<FieldOperation>;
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
     *   display name: 'HarvestDate'
     */
    readonly harvestDate: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'OperationId'
     */
    readonly operationId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RevenueEstimate'
     */
    readonly revenueEstimate: $PropType['double'] | undefined;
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
     *   display name: 'WastePercentage'
     */
    readonly wastePercentage: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'YieldQualityGrade'
     */
    readonly yieldQualityGrade: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'YieldQuantityKg'
     */
    readonly yieldQuantityKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'YieldRecordId'
     */
    readonly yieldRecordId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<CropYieldRecord, CropYieldRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CropYieldRecord.Props = keyof CropYieldRecord.Props,
  > = $Osdk.Instance<CropYieldRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof CropYieldRecord.Props = keyof CropYieldRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface CropYieldRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'CropYieldRecord';
  primaryKeyApiName: 'yieldRecordId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: CropYieldRecord.ObjectSet;
    props: CropYieldRecord.Props;
    linksType: CropYieldRecord.Links;
    strictProps: CropYieldRecord.StrictProps;
    requiredProps: 'yieldRecordId';
    apiName: 'CropYieldRecord';
    description: 'A record of harvested yield from an orchard block, used to track production output and inform future field operation planning.';
    displayName: 'Crop Yield Record';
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
      producingOperation: $ObjectMetadata.Link<FieldOperation, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'yieldRecordId';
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
       *   display name: 'HarvestDate'
       */
      harvestDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'OperationId'
       */
      operationId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RevenueEstimate'
       */
      revenueEstimate: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'WastePercentage'
       */
      wastePercentage: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YieldQualityGrade'
       */
      yieldQualityGrade: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YieldQuantityKg'
       */
      yieldQuantityKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'YieldRecordId'
       */
      yieldRecordId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.CropYieldRecord';
    status: 'ACTIVE';
    titleProperty: 'yieldRecordId';
    type: 'object';
    visibility: undefined;
  };
}

export const CropYieldRecord = {
  type: 'object',
  apiName: 'CropYieldRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'yieldRecordId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.CropYieldRecord',
  },
} satisfies CropYieldRecord & { internalDoNotUseMetadata: { rid: string } } as CropYieldRecord;
