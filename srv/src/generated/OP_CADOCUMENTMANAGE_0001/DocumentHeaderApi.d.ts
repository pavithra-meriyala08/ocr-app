/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */

import { DocumentHeader } from './DocumentHeader';
import { DocumentHeaderRequestBuilder } from './DocumentHeaderRequestBuilder';
import { BpItemApi } from './BpItemApi';
import { GlItemApi } from './GlItemApi';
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
  OneToManyLink
} from '@sap-cloud-sdk/odata-v4';
export declare class DocumentHeaderApi<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> implements EntityApi<DocumentHeader<DeSerializersT>, DeSerializersT> {
  deSerializers: DeSerializersT;
  private constructor();
  /**
   * Do not use this method or the constructor directly.
   * Use the service function as described in the documentation to get an API instance.
   */
  static _privateFactory<
    DeSerializersT extends DeSerializers = DefaultDeSerializers
  >(deSerializers?: DeSerializersT): DocumentHeaderApi<DeSerializersT>;
  private navigationPropertyFields;
  _addNavigationProperties(
    linkedApis: [BpItemApi<DeSerializersT>, GlItemApi<DeSerializersT>]
  ): this;
  entityConstructor: any;
  requestBuilder(): DocumentHeaderRequestBuilder<DeSerializersT>;
  entityBuilder(): EntityBuilderType<
    DocumentHeader<DeSerializersT>,
    DeSerializersT
  >;
  customField<NullableT extends boolean = false>(
    fieldName: string,
    isNullable?: NullableT
  ): CustomField<DocumentHeader<DeSerializersT>, DeSerializersT, NullableT>;
  private _fieldBuilder?;
  get fieldBuilder(): FieldBuilder<any, DeSerializersT>;
  private _schema?;
  get schema(): {
    CA_DOCUMENT_NUMBER: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CREATED_BY_USER: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CREATION_DATE: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CREATION_TIME: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.TimeOfDay',
      false,
      true
    >;
    CA_TAX_COMPANY_CODE: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_STORAGE_LOCATION_OF_TAX_SUPLMNT: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_TAX_CODE_WAS_EXCHANGED: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    TAX_REPORTING_DATE: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_RECONCILIATION_KEY: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_SEPARATE_DOC_IS_CREATED_IN_GL: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_REQUESTED_PERIOD_FOR_GL_TRANSFER: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_APPLICATION_AREA: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_DOCUMENT_TYPE: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_DOCUMENT_ORIGIN_CODE: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    TRANSACTION_CURRENCY: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    DOCUMENT_DATE: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_POSTING_DATE: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    EXCHANGE_RATE_DATE: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_REFERENCE_DOCUMENT: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_RETURN_REASON: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_POSTING_REASON: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    REFERENCE_DOCUMENT_TYPE: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    ORIGINAL_REFERENCE_DOCUMENT: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_REVERSED_DOCUMENT_NUMBER: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CLEARING_INFORMATION: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_REVERSAL_DOCUMENT_NUMBER: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_DOCUMENT_SUPPLEMENTS: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    LOGICAL_SYSTEM: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_WORKFLOW_CHECK_REASON: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_WORKFLOW_CHECK_PROCESS: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_DOCUMENT_TRANSACTION_CLASS: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_DOC_CONTAINS_CASH_FLOW_ITEMS: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_DOCUMENT_CLASS: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_DOCUMENT_VERSION: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    IS_INDIVIDUAL_POSTING: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_DOCUMENT_IS_AGED: OrderableEdmTypeField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    SAP_MESSAGES: CollectionField<
      DocumentHeader<DeSerializers>,
      DeSerializersT,
      Sap_Message,
      false,
      true
    >;
    /**
     * Static representation of the one-to-many navigation property {@link bpItem} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    BP_ITEM: OneToManyLink<
      DocumentHeader<DeSerializersT>,
      DeSerializersT,
      BpItemApi<DeSerializersT>
    >;
    /**
     * Static representation of the one-to-many navigation property {@link glItem} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    GL_ITEM: OneToManyLink<
      DocumentHeader<DeSerializersT>,
      DeSerializersT,
      GlItemApi<DeSerializersT>
    >;
    ALL_FIELDS: AllFields<DocumentHeader<DeSerializers>>;
  };
}
