import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FeedingScheduleRecord } from './FeedingScheduleRecord.js';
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

export namespace AnimalConditionCheckIn {
  export type PropertyKeys =
    | 'appetiteLevel'
    | 'bodyConditionScore'
    | 'checkTimestamp'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'mobilityFlag'
    | 'observerId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly scheduleRecord: $SingleLinkAccessor<FeedingScheduleRecord>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'AppetiteLevel'
     */
    readonly appetiteLevel: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'BodyConditionScore'
     */
    readonly bodyConditionScore: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CheckTimestamp'
     */
    readonly checkTimestamp: $PropType['timestamp'] | undefined;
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
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MobilityFlag'
     */
    readonly mobilityFlag: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ObserverId'
     */
    readonly observerId: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<AnimalConditionCheckIn, AnimalConditionCheckIn.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AnimalConditionCheckIn.Props = keyof AnimalConditionCheckIn.Props,
  > = $Osdk.Instance<AnimalConditionCheckIn, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof AnimalConditionCheckIn.Props = keyof AnimalConditionCheckIn.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface AnimalConditionCheckIn extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'AnimalConditionCheckIn';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: AnimalConditionCheckIn.ObjectSet;
    props: AnimalConditionCheckIn.Props;
    linksType: AnimalConditionCheckIn.Links;
    strictProps: AnimalConditionCheckIn.StrictProps;
    requiredProps: 'entityId';
    apiName: 'AnimalConditionCheckIn';
    description: 'A logged observation of animal condition (body score, mobility, appetite) — read-only record, never a treatment decision.';
    displayName: 'Animal Condition Check-In';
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
      scheduleRecord: $ObjectMetadata.Link<FeedingScheduleRecord, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'AppetiteLevel'
       */
      appetiteLevel: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'BodyConditionScore'
       */
      bodyConditionScore: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CheckTimestamp'
       */
      checkTimestamp: $PropertyDef<'timestamp', 'nullable', 'single'>;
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
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MobilityFlag'
       */
      mobilityFlag: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ObserverId'
       */
      observerId: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.AnimalConditionCheckIn';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const AnimalConditionCheckIn = {
  type: 'object',
  apiName: 'AnimalConditionCheckIn',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.AnimalConditionCheckIn',
  },
} satisfies AnimalConditionCheckIn & { internalDoNotUseMetadata: { rid: string } } as AnimalConditionCheckIn;
