import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordCropYield {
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
    harvestDate: {
      displayName: 'HarvestDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    operationId: {
      displayName: 'OperationId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revenueEstimate: {
      displayName: 'RevenueEstimate';
      multiplicity: false;
      nullable: true;
      type: 'double';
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
    wastePercentage: {
      displayName: 'WastePercentage';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    yieldQualityGrade: {
      displayName: 'YieldQualityGrade';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    yieldQuantityKg: {
      displayName: 'YieldQuantityKg';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    yieldRecordId: {
      displayName: 'YieldRecordId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
  };

  /**
   * Log the yield output from a completed harvest operation, including quantity, quality grade, and revenue estimate.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly harvestDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly operationId?: ActionParam.PrimitiveType<'string'> | null;

    readonly revenueEstimate?: ActionParam.PrimitiveType<'double'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly wastePercentage?: ActionParam.PrimitiveType<'double'> | null;

    readonly yieldQualityGrade: ActionParam.PrimitiveType<'string'>;

    readonly yieldQuantityKg: ActionParam.PrimitiveType<'double'>;

    readonly yieldRecordId: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Log the yield output from a completed harvest operation, including quantity, quality grade, and revenue estimate.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordCropYield.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordCropYield.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Log the yield output from a completed harvest operation, including quantity, quality grade, and revenue estimate.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"timestamp">} harvestDate
 * @param {ActionParam.PrimitiveType<"string">} [operationId]
 * @param {ActionParam.PrimitiveType<"double">} [revenueEstimate]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} [wastePercentage]
 * @param {ActionParam.PrimitiveType<"string">} yieldQualityGrade
 * @param {ActionParam.PrimitiveType<"double">} yieldQuantityKg
 * @param {ActionParam.PrimitiveType<"string">} yieldRecordId
 */
export interface recordCropYield extends ActionDefinition<recordCropYield.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordCropYield';
    description: 'Log the yield output from a completed harvest operation, including quantity, quality grade, and revenue estimate.';
    displayName: 'Record Crop Yield';
    modifiedEntities: {
      CropYieldRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: recordCropYield.ParamsDefinition;
    rid: 'ri.action.record-crop-yield';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-crop-yield';

    signatures: recordCropYield.Signatures;
  };
  apiName: 'recordCropYield';
  type: 'action';
  unsanitizedApiName: 'record-crop-yield';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordCropYield: recordCropYield = {
  apiName: 'recordCropYield',
  type: 'action',
  unsanitizedApiName: 'record-crop-yield',
  osdkMetadata: $osdkMetadata,
};
