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
  defaultDeSerializers,
  DefaultDeSerializers,
  DeSerializers,
  AllFields,
  entityBuilder,
  EntityBuilderType,
  EntityApi,
  FieldBuilder,
  Time,
  OrderableEdmTypeField,
  CollectionField,
  OneToManyLink
} from '@sap-cloud-sdk/odata-v4';
export class DocumentHeaderApi<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> implements EntityApi<DocumentHeader<DeSerializersT>, DeSerializersT> {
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
  ): DocumentHeaderApi<DeSerializersT> {
    return new DocumentHeaderApi(deSerializers);
  }

  private navigationPropertyFields!: {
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
  };

  _addNavigationProperties(
    linkedApis: [BpItemApi<DeSerializersT>, GlItemApi<DeSerializersT>]
  ): this {
    this.navigationPropertyFields = {
      BP_ITEM: new OneToManyLink('_BPItem', this, linkedApis[0]),
      GL_ITEM: new OneToManyLink('_GLItem', this, linkedApis[1])
    };
    return this;
  }

  entityConstructor = DocumentHeader;

  requestBuilder(): DocumentHeaderRequestBuilder<DeSerializersT> {
    return new DocumentHeaderRequestBuilder<DeSerializersT>(this);
  }

  entityBuilder(): EntityBuilderType<
    DocumentHeader<DeSerializersT>,
    DeSerializersT
  > {
    return entityBuilder<DocumentHeader<DeSerializersT>, DeSerializersT>(this);
  }

  customField<NullableT extends boolean = false>(
    fieldName: string,
    isNullable: NullableT = false as NullableT
  ): CustomField<DocumentHeader<DeSerializersT>, DeSerializersT, NullableT> {
    return new CustomField(
      fieldName,
      this.entityConstructor,
      this.deSerializers,
      isNullable
    ) as any;
  }

  private _fieldBuilder?: FieldBuilder<typeof DocumentHeader, DeSerializersT>;
  get fieldBuilder() {
    if (!this._fieldBuilder) {
      this._fieldBuilder = new FieldBuilder(DocumentHeader, this.deSerializers);
    }
    return this._fieldBuilder;
  }

  private _schema?: {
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
         * Static representation of the {@link createdByUser} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CREATED_BY_USER: fieldBuilder.buildEdmTypeField(
          'CreatedByUser',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link creationDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CREATION_DATE: fieldBuilder.buildEdmTypeField(
          'CreationDate',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link creationTime} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CREATION_TIME: fieldBuilder.buildEdmTypeField(
          'CreationTime',
          'Edm.TimeOfDay',
          false
        ),
        /**
         * Static representation of the {@link caTaxCompanyCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_COMPANY_CODE: fieldBuilder.buildEdmTypeField(
          'CATaxCompanyCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caStorageLocationOfTaxSuplmnt} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_STORAGE_LOCATION_OF_TAX_SUPLMNT: fieldBuilder.buildEdmTypeField(
          'CAStorageLocationOfTaxSuplmnt',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caTaxCodeWasExchanged} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_CODE_WAS_EXCHANGED: fieldBuilder.buildEdmTypeField(
          'CATaxCodeWasExchanged',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link taxReportingDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        TAX_REPORTING_DATE: fieldBuilder.buildEdmTypeField(
          'TaxReportingDate',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link caReconciliationKey} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_RECONCILIATION_KEY: fieldBuilder.buildEdmTypeField(
          'CAReconciliationKey',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caSeparateDocIsCreatedInGl} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_SEPARATE_DOC_IS_CREATED_IN_GL: fieldBuilder.buildEdmTypeField(
          'CASeparateDocIsCreatedInGL',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link caRequestedPeriodForGlTransfer} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_REQUESTED_PERIOD_FOR_GL_TRANSFER: fieldBuilder.buildEdmTypeField(
          'CARequestedPeriodForGLTransfer',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caApplicationArea} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_APPLICATION_AREA: fieldBuilder.buildEdmTypeField(
          'CAApplicationArea',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caDocumentType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOCUMENT_TYPE: fieldBuilder.buildEdmTypeField(
          'CADocumentType',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caDocumentOriginCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOCUMENT_ORIGIN_CODE: fieldBuilder.buildEdmTypeField(
          'CADocumentOriginCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link transactionCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        TRANSACTION_CURRENCY: fieldBuilder.buildEdmTypeField(
          'TransactionCurrency',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link documentDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        DOCUMENT_DATE: fieldBuilder.buildEdmTypeField(
          'DocumentDate',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link caPostingDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_POSTING_DATE: fieldBuilder.buildEdmTypeField(
          'CAPostingDate',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link exchangeRateDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        EXCHANGE_RATE_DATE: fieldBuilder.buildEdmTypeField(
          'ExchangeRateDate',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link caReferenceDocument} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_REFERENCE_DOCUMENT: fieldBuilder.buildEdmTypeField(
          'CAReferenceDocument',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caReturnReason} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_RETURN_REASON: fieldBuilder.buildEdmTypeField(
          'CAReturnReason',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caPostingReason} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_POSTING_REASON: fieldBuilder.buildEdmTypeField(
          'CAPostingReason',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link referenceDocumentType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        REFERENCE_DOCUMENT_TYPE: fieldBuilder.buildEdmTypeField(
          'ReferenceDocumentType',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link originalReferenceDocument} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ORIGINAL_REFERENCE_DOCUMENT: fieldBuilder.buildEdmTypeField(
          'OriginalReferenceDocument',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caReversedDocumentNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_REVERSED_DOCUMENT_NUMBER: fieldBuilder.buildEdmTypeField(
          'CAReversedDocumentNumber',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caClearingInformation} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CLEARING_INFORMATION: fieldBuilder.buildEdmTypeField(
          'CAClearingInformation',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caReversalDocumentNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_REVERSAL_DOCUMENT_NUMBER: fieldBuilder.buildEdmTypeField(
          'CAReversalDocumentNumber',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caDocumentSupplements} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOCUMENT_SUPPLEMENTS: fieldBuilder.buildEdmTypeField(
          'CADocumentSupplements',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link logicalSystem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        LOGICAL_SYSTEM: fieldBuilder.buildEdmTypeField(
          'LogicalSystem',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caWorkflowCheckReason} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_WORKFLOW_CHECK_REASON: fieldBuilder.buildEdmTypeField(
          'CAWorkflowCheckReason',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caWorkflowCheckProcess} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_WORKFLOW_CHECK_PROCESS: fieldBuilder.buildEdmTypeField(
          'CAWorkflowCheckProcess',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caDocumentTransactionClass} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOCUMENT_TRANSACTION_CLASS: fieldBuilder.buildEdmTypeField(
          'CADocumentTransactionClass',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caDocContainsCashFlowItems} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOC_CONTAINS_CASH_FLOW_ITEMS: fieldBuilder.buildEdmTypeField(
          'CADocContainsCashFlowItems',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link caDocumentClass} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOCUMENT_CLASS: fieldBuilder.buildEdmTypeField(
          'CADocumentClass',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caDocumentVersion} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOCUMENT_VERSION: fieldBuilder.buildEdmTypeField(
          'CADocumentVersion',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link isIndividualPosting} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        IS_INDIVIDUAL_POSTING: fieldBuilder.buildEdmTypeField(
          'IsIndividualPosting',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link caDocumentIsAged} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOCUMENT_IS_AGED: fieldBuilder.buildEdmTypeField(
          'CADocumentIsAged',
          'Edm.Boolean',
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
        ALL_FIELDS: new AllFields('*', DocumentHeader)
      };
    }

    return this._schema;
  }
}
