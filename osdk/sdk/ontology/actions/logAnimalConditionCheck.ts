import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace logAnimalConditionCheck {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    appetiteLevel: {
      displayName: 'AppetiteLevel';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    bodyConditionScore: {
      displayName: 'BodyConditionScore';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    checkTimestamp: {
      displayName: 'CheckTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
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
    mobilityFlag: {
      displayName: 'MobilityFlag';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    observerId: {
      displayName: 'ObserverId';
      multiplicity: false;
      nullable: true;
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
   * Records an animal condition observation. This action never triggers treatment or welfare decisions.
   */
  export interface Params {
    readonly appetiteLevel?: ActionParam.PrimitiveType<'string'> | null;

    readonly bodyConditionScore: ActionParam.PrimitiveType<'integer'>;

    readonly checkTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly mobilityFlag: ActionParam.PrimitiveType<'boolean'>;

    readonly observerId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records an animal condition observation. This action never triggers treatment or welfare decisions.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: logAnimalConditionCheck.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<logAnimalConditionCheck.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records an animal condition observation. This action never triggers treatment or welfare decisions.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [appetiteLevel]
 * @param {ActionParam.PrimitiveType<"integer">} bodyConditionScore
 * @param {ActionParam.PrimitiveType<"timestamp">} checkTimestamp
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} mobilityFlag
 * @param {ActionParam.PrimitiveType<"string">} [observerId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface logAnimalConditionCheck extends ActionDefinition<logAnimalConditionCheck.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'logAnimalConditionCheck';
    description: 'Records an animal condition observation. This action never triggers treatment or welfare decisions.';
    displayName: 'Log Animal Condition Check-In';
    modifiedEntities: {
      AnimalConditionCheckIn: {
        created: true;
        modified: false;
      };
    };
    parameters: logAnimalConditionCheck.ParamsDefinition;
    rid: 'ri.action.log-animal-condition-check';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'log-animal-condition-check';

    signatures: logAnimalConditionCheck.Signatures;
  };
  apiName: 'logAnimalConditionCheck';
  type: 'action';
  unsanitizedApiName: 'log-animal-condition-check';
  osdkMetadata: typeof $osdkMetadata;
}

export const logAnimalConditionCheck: logAnimalConditionCheck = {
  apiName: 'logAnimalConditionCheck',
  type: 'action',
  unsanitizedApiName: 'log-animal-condition-check',
  osdkMetadata: $osdkMetadata,
};
