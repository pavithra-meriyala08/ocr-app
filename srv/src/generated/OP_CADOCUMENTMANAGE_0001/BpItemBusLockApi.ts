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
  defaultDeSerializers,
  DefaultDeSerializers,
  DeSerializers,
  AllFields,
  entityBuilder,
  EntityBuilderType,
  EntityApi,
  FieldBuilder,
  OrderableEdmTypeField,
  CollectionField,
  OneToOneLink
} from '@sap-cloud-sdk/odata-v4';
export class BpItemBusLockApi<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> implements EntityApi<BpItemBusLock<DeSerializersT>, DeSerializersT> {
  public deSerializers: DeSerializersT;

  private constructor(
    deSerializers: DeSerializersT = defaultDeSerializers as any
  ) {
    this.deSerializers = deSerializers;
  }

  /**
   * Do not use this method or the constructor directly.
   * Use the service function as described in the documentation to get an API instance.
   */
  public static _privateFactory<
    DeSerializersT extends DeSerializers = DefaultDeSerializers
  >(
    deSerializers: DeSerializersT = defaultDeSerializers as any
  ): BpItemBusLockApi<DeSerializersT> {
    return new BpItemBusLockApi(deSerializers);
  }

  private navigationPropertyFields!: {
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
  };

  _addNavigationProperties(
    linkedApis: [BpItemApi<DeSerializersT>, DocumentHeaderApi<DeSerializersT>]
  ): this {
    this.navigationPropertyFields = {
      BP_ITEM: new OneToOneLink('_BPItem', this, linkedApis[0]),
      DOC_HEADER: new OneToOneLink('_DocHeader', this, linkedApis[1])
    };
    return this;
  }

  entityConstructor = BpItemBusLock;

  requestBuilder(): BpItemBusLockRequestBuilder<DeSerializersT> {
    return new BpItemBusLockRequestBuilder<DeSerializersT>(this);
  }

  entityBuilder(): EntityBuilderType<
    BpItemBusLock<DeSerializersT>,
    DeSerializersT
  > {
    return entityBuilder<BpItemBusLock<DeSerializersT>, DeSerializersT>(this);
  }

  customField<NullableT extends boolean = false>(
    fieldName: string,
    isNullable: NullableT = false as NullableT
  ): CustomField<BpItemBusLock<DeSerializersT>, DeSerializersT, NullableT> {
    return new CustomField(
      fieldName,
      this.entityConstructor,
      this.deSerializers,
      isNullable
    ) as any;
  }

  private _fieldBuilder?: FieldBuilder<typeof BpItemBusLock, DeSerializersT>;
  get fieldBuilder() {
    if (!this._fieldBuilder) {
      this._fieldBuilder = new FieldBuilder(BpItemBusLock, this.deSerializers);
    }
    return this._fieldBuilder;
  }

  private _schema?: {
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

  get schema() {
    if (!this._schema) {
      const fieldBuilder = this.fieldBuilder;
      this._schema = {
        /**
         * Static representation of the {@link caDocumentNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOCUMENT_NUMBER: fieldBuilder.buildEdmTypeField(
          'CADocumentNumber',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caRepetitionItemNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_REPETITION_ITEM_NUMBER: fieldBuilder.buildEdmTypeField(
          'CARepetitionItemNumber',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link cabpItemNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CABP_ITEM_NUMBER: fieldBuilder.buildEdmTypeField(
          'CABPItemNumber',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caSubItemNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_SUB_ITEM_NUMBER: fieldBuilder.buildEdmTypeField(
          'CASubItemNumber',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caBusinessProcess} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_BUSINESS_PROCESS: fieldBuilder.buildEdmTypeField(
          'CABusinessProcess',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caBusinessLockReason} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_BUSINESS_LOCK_REASON: fieldBuilder.buildEdmTypeField(
          'CABusinessLockReason',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caBusinessLockValidFrom} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_BUSINESS_LOCK_VALID_FROM: fieldBuilder.buildEdmTypeField(
          'CABusinessLockValidFrom',
          'Edm.Date',
          false
        ),
        /**
         * Static representation of the {@link caBusinessLockValidTo} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_BUSINESS_LOCK_VALID_TO: fieldBuilder.buildEdmTypeField(
          'CABusinessLockValidTo',
          'Edm.Date',
          false
        ),
        /**
         * Static representation of the {@link sapMessages} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SAP_MESSAGES: fieldBuilder.buildCollectionField(
          'SAP__Messages',
          Sap_Message,
          false
        ),
        ...this.navigationPropertyFields,
        /**
         *
         * All fields selector.
         */
        ALL_FIELDS: new AllFields('*', BpItemBusLock)
      };
    }

    return this._schema;
  }
}
