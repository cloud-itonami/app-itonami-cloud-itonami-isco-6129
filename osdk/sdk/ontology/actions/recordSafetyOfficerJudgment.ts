import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace recordSafetyOfficerJudgment {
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
    judgmentText: {
      displayName: 'JudgmentText';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    judgmentTimestamp: {
      displayName: 'JudgmentTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    officerId: {
      displayName: 'OfficerId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    overrideActive: {
      displayName: 'OverrideActive';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    scopeCategory: {
      displayName: 'ScopeCategory';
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
   * Records a safety officer's judgment. This is a human-only action; the scheduling robot cannot create or modify it.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly judgmentText: ActionParam.PrimitiveType<'string'>;

    readonly judgmentTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly officerId: ActionParam.PrimitiveType<'string'>;

    readonly overrideActive?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly scopeCategory?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a safety officer's judgment. This is a human-only action; the scheduling robot cannot create or modify it.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: recordSafetyOfficerJudgment.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<recordSafetyOfficerJudgment.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a safety officer's judgment. This is a human-only action; the scheduling robot cannot create or modify it.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} judgmentText
 * @param {ActionParam.PrimitiveType<"timestamp">} judgmentTimestamp
 * @param {ActionParam.PrimitiveType<"string">} officerId
 * @param {ActionParam.PrimitiveType<"boolean">} [overrideActive]
 * @param {ActionParam.PrimitiveType<"string">} [scopeCategory]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface recordSafetyOfficerJudgment extends ActionDefinition<recordSafetyOfficerJudgment.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'recordSafetyOfficerJudgment';
    description: "Records a safety officer's judgment. This is a human-only action; the scheduling robot cannot create or modify it.";
    displayName: 'Record Safety Officer Judgment';
    modifiedEntities: {
      FarmSafetyOfficerJudgment: {
        created: true;
        modified: false;
      };
    };
    parameters: recordSafetyOfficerJudgment.ParamsDefinition;
    rid: 'ri.action.record-safety-officer-judgment';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'record-safety-officer-judgment';

    signatures: recordSafetyOfficerJudgment.Signatures;
  };
  apiName: 'recordSafetyOfficerJudgment';
  type: 'action';
  unsanitizedApiName: 'record-safety-officer-judgment';
  osdkMetadata: typeof $osdkMetadata;
}

export const recordSafetyOfficerJudgment: recordSafetyOfficerJudgment = {
  apiName: 'recordSafetyOfficerJudgment',
  type: 'action',
  unsanitizedApiName: 'record-safety-officer-judgment',
  osdkMetadata: $osdkMetadata,
};
