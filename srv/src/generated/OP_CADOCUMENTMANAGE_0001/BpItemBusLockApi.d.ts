/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */

import { BpItemBusLock } from './BpItemBusLock';
import { BpItemBusLockRequestBuilder } from './BpItemBusLockRequestBuilder';
import { BpItemApi } from './BpItemApi';
import { DocumentHeaderApi } from './DocumentHeaderApi';
import { Sap_Message } from './Sap_Message';
import {
  CustomField,
  DefaultDeSerializers,
  DeSerializers,
  AllFields,
  EntityBuilderType,
  EntityApi,
  FieldBuilder,
  OrderableEdmTypeField,
  CollectionField,
  OneToOneLink
} from '@sap-cloud-sdk/odata-v4';
export declare class BpItemBusLockApi<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> implements EntityApi<BpItemBusLock<DeSerializersT>, DeSerializersT> {
  deSerializers: DeSerializersT;
  private constructor();
  /**
   * Do not use this method or the constructor directly.
   * Use the service function as described in the documentation to get an API instance.
   */
  static _privateFactory<
    DeSerializersT extends DeSerializers = DefaultDeSerializers
  >(deSerializers?: DeSerializersT): BpItemBusLockApi<DeSerializersT>;
  private navigationPropertyFields;
  _addNavigationProperties(
    linkedApis: [BpItemApi<DeSerializersT>, DocumentHeaderApi<DeSerializersT>]
  ): this;
  entityConstructor: any;
  requestBuilder(): BpItemBusLockRequestBuilder<DeSerializersT>;
  entityBuilder(): EntityBuilderType<
    BpItemBusLock<DeSerializersT>,
    DeSerializersT
  >;
  customField<NullableT extends boolean = false>(
    fieldName: string,
    isNullable?: NullableT
  ): CustomField<BpItemBusLock<DeSerializersT>, DeSerializersT, NullableT>;
  private _fieldBuilder?;
  get fieldBuilder(): FieldBuilder<any, DeSerializersT>;
  private _schema?;
  get schema(): {
    CA_DOCUMENT_NUMBER: OrderableEdmTypeField<
      BpItemBusLock<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_REPETITION_ITEM_NUMBER: OrderableEdmTypeField<
      BpItemBusLock<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CABP_ITEM_NUMBER: OrderableEdmTypeField<
      BpItemBusLock<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_SUB_ITEM_NUMBER: OrderableEdmTypeField<
      BpItemBusLock<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_BUSINESS_PROCESS: OrderableEdmTypeField<
      BpItemBusLock<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_BUSINESS_LOCK_REASON: OrderableEdmTypeField<
      BpItemBusLock<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_BUSINESS_LOCK_VALID_FROM: OrderableEdmTypeField<
      BpItemBusLock<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      false,
      true
    >;
    CA_BUSINESS_LOCK_VALID_TO: OrderableEdmTypeField<
      BpItemBusLock<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      false,
      true
    >;
    SAP_MESSAGES: CollectionField<
      BpItemBusLock<DeSerializers>,
      DeSerializersT,
      Sap_Message,
      false,
      true
    >;
    /**
     * Static representation of the one-to-one navigation property {@link bpItem} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    BP_ITEM: OneToOneLink<
      BpItemBusLock<DeSerializersT>,
      DeSerializersT,
      BpItemApi<DeSerializersT>
    >;
    /**
     * Static representation of the one-to-one navigation property {@link docHeader} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    DOC_HEADER: OneToOneLink<
      BpItemBusLock<DeSerializersT>,
      DeSerializersT,
      DocumentHeaderApi<DeSerializersT>
    >;
    ALL_FIELDS: AllFields<BpItemBusLock<DeSerializers>>;
  };
}
