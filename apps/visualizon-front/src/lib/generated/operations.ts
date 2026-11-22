/** Internal type. DO NOT USE DIRECTLY. */
type Exact<T extends { [key: string]: unknown }> = { [K in keyof T]: T[K] };
/** Internal type. DO NOT USE DIRECTLY. */
export type Incremental<T> = T | { [P in keyof T]?: P extends ' $fragmentName' | '__typename' ? T[P] : never };
import type { TypedDocumentNode as DocumentNode } from '@apollo/client/core';
/** The list of types an actor can be */
export type ActorType =
  /** An ActivityPub Application */
  | 'APPLICATION'
  /** An ActivityPub Group */
  | 'GROUP'
  /** An ActivityPub Organization */
  | 'ORGANIZATION'
  /** An ActivityPub Person */
  | 'PERSON'
  /** An ActivityPub Service */
  | 'SERVICE';

export type EventCategory =
  | 'ARTS'
  | 'AUTO_BOAT_AIR'
  | 'BOOK_CLUBS'
  | 'BUSINESS'
  | 'CAUSES'
  | 'COMEDY'
  | 'COMMUNITY'
  | 'CRAFTS'
  | 'FAMILY_EDUCATION'
  | 'FASHION_BEAUTY'
  | 'FILM_MEDIA'
  | 'FOOD_DRINK'
  | 'GAMES'
  | 'HEALTH'
  | 'LANGUAGE_CULTURE'
  | 'LEARNING'
  | 'LGBTQ'
  | 'MEETING'
  | 'MOVEMENTS_POLITICS'
  | 'MUSIC'
  | 'NETWORKING'
  | 'OUTDOORS_ADVENTURE'
  | 'PARTY'
  | 'PERFORMING_VISUAL_ARTS'
  | 'PETS'
  | 'PHOTOGRAPHY'
  | 'SCIENCE_TECH'
  | 'SPIRITUALITY_RELIGION_BELIEFS'
  | 'SPORTS'
  | 'THEATRE';

/** The list of possible options for the event's status */
export type EventStatus =
  /** The event is cancelled */
  | 'CANCELLED'
  /** The event is confirmed */
  | 'CONFIRMED'
  /** The event is tentative */
  | 'TENTATIVE';

/** The list of visibility options for an event */
export type EventVisibility =
  /** Visible only to people members of the group or followers of the person */
  | 'PRIVATE'
  /** Publicly listed and federated. Can be shared. */
  | 'PUBLIC'
  /** Visible only after a moderator accepted */
  | 'RESTRICTED'
  /** Visible only to people with the link - or invited */
  | 'UNLISTED';

export type FetchEventFullQueryVariables = Exact<{
  uuid: string;
}>;


export type FetchEventFullQuery = { event: { id: string | null, uuid: string | null, title: string | null, description: string | null, beginsOn: string | null, endsOn: string | null, url: string | null, status: EventStatus | null, visibility: EventVisibility | null, category: EventCategory | null, onlineAddress: string | null, phoneAddress: string | null, picture: { name: string | null, url: string | null } | null, physicalAddress: { description: string | null, street: string | null, locality: string | null, postalCode: string | null, region: string | null, country: string | null, geom: string | null } | null, tags: Array<{ title: string | null, slug: string | null } | null> | null, organizerActor:
      | { id: string | null, preferredUsername: string | null, name: string | null, domain: string | null, url: string | null }
      | { id: string | null, preferredUsername: string | null, name: string | null, domain: string | null, url: string | null }
      | { id: string | null, preferredUsername: string | null, name: string | null, domain: string | null, url: string | null }
     | null, attributedTo:
      | { id: string | null, preferredUsername: string | null, name: string | null, domain: string | null, url: string | null }
      | { id: string | null, preferredUsername: string | null, name: string | null, domain: string | null, url: string | null }
      | { id: string | null, preferredUsername: string | null, name: string | null, domain: string | null, url: string | null }
     | null } | null };

export type FetchProfileFullQueryVariables = Exact<{
  username: string;
}>;


export type FetchProfileFullQuery = { group: { id: string | null, type: ActorType | null, preferredUsername: string | null, name: string | null, summary: string | null, domain: string | null, url: string | null, avatar: { name: string | null, url: string | null } | null, banner: { name: string | null, url: string | null } | null } | null };


export const FetchEventFullDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"FetchEventFull"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"uuid"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"UUID"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"event"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"uuid"},"value":{"kind":"Variable","name":{"kind":"Name","value":"uuid"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"uuid"}},{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"beginsOn"}},{"kind":"Field","name":{"kind":"Name","value":"endsOn"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"status"}},{"kind":"Field","name":{"kind":"Name","value":"visibility"}},{"kind":"Field","name":{"kind":"Name","value":"category"}},{"kind":"Field","name":{"kind":"Name","value":"onlineAddress"}},{"kind":"Field","name":{"kind":"Name","value":"phoneAddress"}},{"kind":"Field","name":{"kind":"Name","value":"picture"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"physicalAddress"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"description"}},{"kind":"Field","name":{"kind":"Name","value":"street"}},{"kind":"Field","name":{"kind":"Name","value":"locality"}},{"kind":"Field","name":{"kind":"Name","value":"postalCode"}},{"kind":"Field","name":{"kind":"Name","value":"region"}},{"kind":"Field","name":{"kind":"Name","value":"country"}},{"kind":"Field","name":{"kind":"Name","value":"geom"}}]}},{"kind":"Field","name":{"kind":"Name","value":"tags"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"title"}},{"kind":"Field","name":{"kind":"Name","value":"slug"}}]}},{"kind":"Field","name":{"kind":"Name","value":"organizerActor"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"preferredUsername"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"domain"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"attributedTo"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"preferredUsername"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"domain"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}}]} as unknown as DocumentNode<FetchEventFullQuery, FetchEventFullQueryVariables>;
export const FetchProfileFullDocument = {"kind":"Document","definitions":[{"kind":"OperationDefinition","operation":"query","name":{"kind":"Name","value":"FetchProfileFull"},"variableDefinitions":[{"kind":"VariableDefinition","variable":{"kind":"Variable","name":{"kind":"Name","value":"username"}},"type":{"kind":"NonNullType","type":{"kind":"NamedType","name":{"kind":"Name","value":"String"}}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"group"},"arguments":[{"kind":"Argument","name":{"kind":"Name","value":"preferredUsername"},"value":{"kind":"Variable","name":{"kind":"Name","value":"username"}}}],"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"id"}},{"kind":"Field","name":{"kind":"Name","value":"type"}},{"kind":"Field","name":{"kind":"Name","value":"preferredUsername"}},{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"summary"}},{"kind":"Field","name":{"kind":"Name","value":"domain"}},{"kind":"Field","name":{"kind":"Name","value":"url"}},{"kind":"Field","name":{"kind":"Name","value":"avatar"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}},{"kind":"Field","name":{"kind":"Name","value":"banner"},"selectionSet":{"kind":"SelectionSet","selections":[{"kind":"Field","name":{"kind":"Name","value":"name"}},{"kind":"Field","name":{"kind":"Name","value":"url"}}]}}]}}]}}]} as unknown as DocumentNode<FetchProfileFullQuery, FetchProfileFullQueryVariables>;