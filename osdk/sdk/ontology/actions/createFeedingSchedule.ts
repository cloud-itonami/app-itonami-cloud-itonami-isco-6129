import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace createFeedingSchedule {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    completed: {
      displayName: 'Completed';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    feedType: {
      displayName: 'FeedType';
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
    penIdentifier: {
      displayName: 'PenIdentifier';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    quantityKg: {
      displayName: 'QuantityKg';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    scheduleDate: {
      displayName: 'ScheduleDate';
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
   * Creates a new feeding schedule record for a pen or barn section, gated by the husbandry-governor.
   */
  export interface Params {
    readonly completed?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly feedType: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly penIdentifier: ActionParam.PrimitiveType<'string'>;

    readonly quantityKg?: ActionParam.PrimitiveType<'double'> | null;

    readonly scheduleDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new feeding schedule record for a pen or barn section, gated by the husbandry-governor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: createFeedingSchedule.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<createFeedingSchedule.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new feeding schedule record for a pen or barn section, gated by the husbandry-governor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"boolean">} [completed]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} feedType
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} penIdentifier
 * @param {ActionParam.PrimitiveType<"double">} [quantityKg]
 * @param {ActionParam.PrimitiveType<"timestamp">} scheduleDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface createFeedingSchedule extends ActionDefinition<createFeedingSchedule.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'createFeedingSchedule';
    description: 'Creates a new feeding schedule record for a pen or barn section, gated by the husbandry-governor.';
    displayName: 'Create Feeding Schedule';
    modifiedEntities: {
      FeedingScheduleRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: createFeedingSchedule.ParamsDefinition;
    rid: 'ri.action.create-feeding-schedule';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'create-feeding-schedule';

    signatures: createFeedingSchedule.Signatures;
  };
  apiName: 'createFeedingSchedule';
  type: 'action';
  unsanitizedApiName: 'create-feeding-schedule';
  osdkMetadata: typeof $osdkMetadata;
}

export const createFeedingSchedule: createFeedingSchedule = {
  apiName: 'createFeedingSchedule',
  type: 'action',
  unsanitizedApiName: 'create-feeding-schedule',
  osdkMetadata: $osdkMetadata,
};
