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
export class BpItemBusLock<T extends DeSerializers = DefaultDeSerializers>
  extends Entity
  implements BpItemBusLockType<T>
{
  /**
   * Technical entity name for BpItemBusLock.
   */
  static override _entityName = 'BPItemBusLock';
  /**
   * Default url path for the according service.
   */
  static override _defaultBasePath = '/';
  /**
   * All key fields of the BpItemBusLock entity.
   */
  static _keys = [
    'CADocumentNumber',
    'CARepetitionItemNumber',
    'CABPItemNumber',
    'CASubItemNumber',
    'CABusinessProcess',
    'CABusinessLockReason',
    'CABusinessLockValidFrom',
    'CABusinessLockValidTo'
  ];
  /**
   * Ca Document Number.
   * Maximum length: 12.
   */
  declare caDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Repetition Item Number.
   * Maximum length: 3.
   */
  declare caRepetitionItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Cabp Item Number.
   * Maximum length: 4.
   */
  declare cabpItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Sub Item Number.
   * Maximum length: 3.
   */
  declare caSubItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Business Process.
   * Maximum length: 2.
   */
  declare caBusinessProcess: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Business Lock Reason.
   * Maximum length: 1.
   */
  declare caBusinessLockReason: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Business Lock Valid From.
   */
  declare caBusinessLockValidFrom: DeserializedType<T, 'Edm.Date'>;
  /**
   * Ca Business Lock Valid To.
   */
  declare caBusinessLockValidTo: DeserializedType<T, 'Edm.Date'>;
  /**
   * Sap Messages.
   */
  declare sapMessages: Sap_Message<T>[];
  /**
   * One-to-one navigation property to the {@link BpItem} entity.
   */
  declare bpItem?: BpItem<T> | null;
  /**
   * One-to-one navigation property to the {@link DocumentHeader} entity.
   */
  declare docHeader?: DocumentHeader<T> | null;

  constructor(_entityApi: BpItemBusLockApi<T>) {
    super(_entityApi);
  }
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
