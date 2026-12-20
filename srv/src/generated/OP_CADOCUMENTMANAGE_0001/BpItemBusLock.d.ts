/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */

import {
  Entity,
  DefaultDeSerializers,
  DeSerializers,
  DeserializedType
} from '@sap-cloud-sdk/odata-v4';
import { Sap_Message } from './Sap_Message';
import type { BpItemBusLockApi } from './BpItemBusLockApi';
import { BpItem, BpItemType } from './BpItem';
import { DocumentHeader, DocumentHeaderType } from './DocumentHeader';
/**
 * This class represents the entity "BPItemBusLock" of service "com.sap.gateway.srvd_a2x.api_cadocumentmanage.v0001".
 */
export declare class BpItemBusLock<
  T extends DeSerializers = DefaultDeSerializers
>
  extends Entity
  implements BpItemBusLockType<T>
{
  /**
   * Technical entity name for BpItemBusLock.
   */
  static _entityName: string;
  /**
   * Default url path for the according service.
   */
  static _defaultBasePath: string;
  /**
   * All key fields of the BpItemBusLock entity.
   */
  static _keys: string[];
  /**
   * Ca Document Number.
   * Maximum length: 12.
   */
  caDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Repetition Item Number.
   * Maximum length: 3.
   */
  caRepetitionItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Cabp Item Number.
   * Maximum length: 4.
   */
  cabpItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Sub Item Number.
   * Maximum length: 3.
   */
  caSubItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Business Process.
   * Maximum length: 2.
   */
  caBusinessProcess: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Business Lock Reason.
   * Maximum length: 1.
   */
  caBusinessLockReason: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Business Lock Valid From.
   */
  caBusinessLockValidFrom: DeserializedType<T, 'Edm.Date'>;
  /**
   * Ca Business Lock Valid To.
   */
  caBusinessLockValidTo: DeserializedType<T, 'Edm.Date'>;
  /**
   * Sap Messages.
   */
  sapMessages: Sap_Message<T>[];
  /**
   * One-to-one navigation property to the {@link BpItem} entity.
   */
  bpItem?: BpItem<T> | null;
  /**
   * One-to-one navigation property to the {@link DocumentHeader} entity.
   */
  docHeader?: DocumentHeader<T> | null;
  constructor(_entityApi: BpItemBusLockApi<T>);
}
export interface BpItemBusLockType<
  T extends DeSerializers = DefaultDeSerializers
> {
  caDocumentNumber: DeserializedType<T, 'Edm.String'>;
  caRepetitionItemNumber: DeserializedType<T, 'Edm.String'>;
  cabpItemNumber: DeserializedType<T, 'Edm.String'>;
  caSubItemNumber: DeserializedType<T, 'Edm.String'>;
  caBusinessProcess: DeserializedType<T, 'Edm.String'>;
  caBusinessLockReason: DeserializedType<T, 'Edm.String'>;
  caBusinessLockValidFrom: DeserializedType<T, 'Edm.Date'>;
  caBusinessLockValidTo: DeserializedType<T, 'Edm.Date'>;
  sapMessages: Sap_Message<T>[];
  bpItem?: BpItemType<T> | null;
  docHeader?: DocumentHeaderType<T> | null;
}
