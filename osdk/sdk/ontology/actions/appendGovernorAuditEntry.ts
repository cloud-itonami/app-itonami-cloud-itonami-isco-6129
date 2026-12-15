import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace appendGovernorAuditEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actionTimestamp: {
      displayName: 'ActionTimestamp';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    actionType: {
      displayName: 'ActionType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    actorIdentity: {
      displayName: 'ActorIdentity';
      multiplicity: false;
      nullable: true;
      type: 'string';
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
    governorApproval: {
      displayName: 'GovernorApproval';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    rejectionReason: {
      displayName: 'RejectionReason';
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
   * Appends an immutable audit entry to the governor ledger for any automated action taken by the scheduling robot.
   */
  export interface Params {
    readonly actionTimestamp: ActionParam.PrimitiveType<'timestamp'>;

    readonly actionType: ActionParam.PrimitiveType<'string'>;

    readonly actorIdentity?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorApproval: ActionParam.PrimitiveType<'boolean'>;

    readonly rejectionReason?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Appends an immutable audit entry to the governor ledger for any automated action taken by the scheduling robot.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: appendGovernorAuditEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<appendGovernorAuditEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Appends an immutable audit entry to the governor ledger for any automated action taken by the scheduling robot.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} actionTimestamp
 * @param {ActionParam.PrimitiveType<"string">} actionType
 * @param {ActionParam.PrimitiveType<"string">} [actorIdentity]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} governorApproval
 * @param {ActionParam.PrimitiveType<"string">} [rejectionReason]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface appendGovernorAuditEntry extends ActionDefinition<appendGovernorAuditEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'appendGovernorAuditEntry';
    description: 'Appends an immutable audit entry to the governor ledger for any automated action taken by the scheduling robot.';
    displayName: 'Append Governor Audit Entry';
    modifiedEntities: {
      GovernorAuditLedgerEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: appendGovernorAuditEntry.ParamsDefinition;
    rid: 'ri.action.append-governor-audit-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'append-governor-audit-entry';

    signatures: appendGovernorAuditEntry.Signatures;
  };
  apiName: 'appendGovernorAuditEntry';
  type: 'action';
  unsanitizedApiName: 'append-governor-audit-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const appendGovernorAuditEntry: appendGovernorAuditEntry = {
  apiName: 'appendGovernorAuditEntry',
  type: 'action',
  unsanitizedApiName: 'append-governor-audit-entry',
  osdkMetadata: $osdkMetadata,
};
