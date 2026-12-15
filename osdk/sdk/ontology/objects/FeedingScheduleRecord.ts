import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { AnimalConditionCheckIn } from './AnimalConditionCheckIn.js';
import type { CrewTaskAssignment } from './CrewTaskAssignment.js';
import type { FeedProcurementOrder } from './FeedProcurementOrder.js';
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

export namespace FeedingScheduleRecord {
  export type PropertyKeys =
    | 'completed'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'feedType'
    | 'governanceStatus'
    | 'penIdentifier'
    | 'quantityKg'
    | 'scheduleDate'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly conditionChecks: AnimalConditionCheckIn.ObjectSet;
    readonly procurementOrder: $SingleLinkAccessor<FeedProcurementOrder>;
    readonly taskAssignment: $SingleLinkAccessor<CrewTaskAssignment>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'Completed'
     */
    readonly completed: $PropType['boolean'] | undefined;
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
    readonly entityId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'FeedType'
     */
    readonly feedType: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'PenIdentifier'
     */
    readonly penIdentifier: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityKg'
     */
    readonly quantityKg: $PropType['double'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScheduleDate'
     */
    readonly scheduleDate: $PropType['timestamp'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<FeedingScheduleRecord, FeedingScheduleRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FeedingScheduleRecord.Props = keyof FeedingScheduleRecord.Props,
  > = $Osdk.Instance<FeedingScheduleRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof FeedingScheduleRecord.Props = keyof FeedingScheduleRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface FeedingScheduleRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'FeedingScheduleRecord';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: FeedingScheduleRecord.ObjectSet;
    props: FeedingScheduleRecord.Props;
    linksType: FeedingScheduleRecord.Links;
    strictProps: FeedingScheduleRecord.StrictProps;
    requiredProps: 'entityId';
    apiName: 'FeedingScheduleRecord';
    description: 'A scheduled feeding event for a pen or barn, tracking timing, feed type, and completion status.';
    displayName: 'Feeding Schedule Record';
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
      conditionChecks: $ObjectMetadata.Link<AnimalConditionCheckIn, true>;
      procurementOrder: $ObjectMetadata.Link<FeedProcurementOrder, false>;
      taskAssignment: $ObjectMetadata.Link<CrewTaskAssignment, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'Completed'
       */
      completed: $PropertyDef<'boolean', 'nullable', 'single'>;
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
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'FeedType'
       */
      feedType: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'PenIdentifier'
       */
      penIdentifier: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityKg'
       */
      quantityKg: $PropertyDef<'double', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScheduleDate'
       */
      scheduleDate: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
    rid: 'ri.FeedingScheduleRecord';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const FeedingScheduleRecord = {
  type: 'object',
  apiName: 'FeedingScheduleRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.FeedingScheduleRecord',
  },
} satisfies FeedingScheduleRecord & { internalDoNotUseMetadata: { rid: string } } as FeedingScheduleRecord;
