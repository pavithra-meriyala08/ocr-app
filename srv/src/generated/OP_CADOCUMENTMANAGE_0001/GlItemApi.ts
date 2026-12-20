/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */

import { GlItem } from './GlItem';
import { GlItemRequestBuilder } from './GlItemRequestBuilder';
import { DocumentHeaderApi } from './DocumentHeaderApi';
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
  OneToOneLink
} from '@sap-cloud-sdk/odata-v4';
export class GlItemApi<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> implements EntityApi<GlItem<DeSerializersT>, DeSerializersT> {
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
  ): GlItemApi<DeSerializersT> {
    return new GlItemApi(deSerializers);
  }

  private navigationPropertyFields!: {
    /**
     * Static representation of the one-to-one navigation property {@link docHeader} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    DOC_HEADER: OneToOneLink<
      GlItem<DeSerializersT>,
      DeSerializersT,
      DocumentHeaderApi<DeSerializersT>
    >;
  };

  _addNavigationProperties(
    linkedApis: [DocumentHeaderApi<DeSerializersT>]
  ): this {
    this.navigationPropertyFields = {
      DOC_HEADER: new OneToOneLink('_DocHeader', this, linkedApis[0])
    };
    return this;
  }

  entityConstructor = GlItem;

  requestBuilder(): GlItemRequestBuilder<DeSerializersT> {
    return new GlItemRequestBuilder<DeSerializersT>(this);
  }

  entityBuilder(): EntityBuilderType<GlItem<DeSerializersT>, DeSerializersT> {
    return entityBuilder<GlItem<DeSerializersT>, DeSerializersT>(this);
  }

  customField<NullableT extends boolean = false>(
    fieldName: string,
    isNullable: NullableT = false as NullableT
  ): CustomField<GlItem<DeSerializersT>, DeSerializersT, NullableT> {
    return new CustomField(
      fieldName,
      this.entityConstructor,
      this.deSerializers,
      isNullable
    ) as any;
  }

  private _fieldBuilder?: FieldBuilder<typeof GlItem, DeSerializersT>;
  get fieldBuilder() {
    if (!this._fieldBuilder) {
      this._fieldBuilder = new FieldBuilder(GlItem, this.deSerializers);
    }
    return this._fieldBuilder;
  }

  private _schema?: {
    CA_DOCUMENT_NUMBER: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CAGL_ITEM_NUMBER: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    COMPANY_CODE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    BUSINESS_AREA: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    BUSINESS_PLACE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    SEGMENT: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    PROFIT_CENTER: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    PARTNER_COMPANY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    GL_ACCOUNT: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    VALUE_DATE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_EXCHANGE_RATE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    EXCH_RATE_IS_INDIRECT_QUOTATION: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    TRANSACTION_CURRENCY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CURRENCY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_AMOUNT_IN_LOCAL_CURRENCY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_AMOUNT_IN_TRANSACTION_CURRENCY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_AMOUNT_IN_SECOND_CURRENCY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_AMOUNT_IN_THIRD_CURRENCY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_ACCOUNT_ASSIGNMENT_CATEGORY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_ACCOUNT_ASSIGNMENT: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    COST_CENTER: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    SALES_ORDER: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    SALES_ORDER_ITEM: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_RECONCILIATION_KEY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_INTERNAL_POSTING_REASON_CODE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_NEGATIVE_POSTING_CONTROL_CODE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CAGL_POSTING_CURRENCY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    LEDGER_GROUP: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    PROFITABILITY_SEGMENT_2: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    PROFITABILITY_SEGMENT_CHANGES: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    PLANNING_LEVEL: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_REPETITION_GROUP: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_TRANSACTION_KEY_ACCOUNT_DETN: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CONDITION_TYPE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_IS_SEPARATE_LINE_ITEM_IN_GL: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    BASE_UNIT: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    TAX_CODE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_SUPPLEMENTARY_TAX_CODE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_WITHHOLDING_TAX_SUPPLEMENT: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_OTHER_TAX_CODE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_GROUPING_CODE_FOR_TAX_ITEMS: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    TAX_JURISDICTION: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_ENTERED_TAX_JURISDICTION_CODE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_TAX_JURISDICTION_LEVEL_COUNTER: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_TAX_EXCEPTION_ID: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_TAX_DATE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_TAX_BASE_AMOUNT_IN_LOCAL_CURRENCY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_TAX_BASE_AMOUNT: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_NON_DEDUCTIBLE_TX_AMT_IN_DOC_CRCY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_NON_DEDUCTIBLE_TX_AMT_IN_LOCL_CRCY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_CONTAINS_NON_DEDUCTIBLE_INPT_TAX: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_TAX_RATE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    GROSS_INCOME_TAX_ACTIVITY_CODE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    EMPLOYMENT_TAX_DISTRIBUTION_TYPE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_TAX_PORTION_IN_LOCAL_CURRENCY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_TAX_PORTION_IN_TRANS_CURRENCY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_TAX_IS_CALCULATED_EXTERNALLY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_ALTV_EXCHANGE_RATE_SET_CODE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_IS_CASH_FLOW_ITEM: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_CASH_FLOW_ACCOUNT: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CASH_FLOW_COMPANY_CODE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    HOUSE_BANK: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    HOUSE_BANK_ACCOUNT: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    QUANTITY_SIGN_CODE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    BANK_STATEMENT_SHORT_ID: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    BANK_STATEMENT_ITEM: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CASH_MANAGEMENT_LINK_TYPE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CASH_MANAGEMENT_LINK: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_ITM_IS_CREATED_BY_POSTG_INTERFACE: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_STATUS_OF_EURO_CONVERSION: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_PROFIT_ANALYSIS_UPDT_IS_DIRECT: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_INVCG_GROUPING_KEY: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CTRL_FIELD_FOR_ACCT_ASSGMT_DISTR: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_UPDATE_METHOD_FOR_FUNDS_MGMT: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    ORIGINAL_FINANCIAL_MGMT_AREA: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    ORIGL_YEAR_FOR_FIN_MGMT_ACCT_ASSGMT: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    EARMARKED_FUNDS_DOCUMENT: OrderableEdmTypeField<
      GlItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    /**
     * Static representation of the one-to-one navigation property {@link docHeader} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    DOC_HEADER: OneToOneLink<
      GlItem<DeSerializersT>,
      DeSerializersT,
      DocumentHeaderApi<DeSerializersT>
    >;
    ALL_FIELDS: AllFields<GlItem<DeSerializers>>;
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
         * Static representation of the {@link caglItemNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CAGL_ITEM_NUMBER: fieldBuilder.buildEdmTypeField(
          'CAGLItemNumber',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link companyCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        COMPANY_CODE: fieldBuilder.buildEdmTypeField(
          'CompanyCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link businessArea} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        BUSINESS_AREA: fieldBuilder.buildEdmTypeField(
          'BusinessArea',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link businessPlace} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        BUSINESS_PLACE: fieldBuilder.buildEdmTypeField(
          'BusinessPlace',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link segment} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SEGMENT: fieldBuilder.buildEdmTypeField('Segment', 'Edm.String', false),
        /**
         * Static representation of the {@link profitCenter} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        PROFIT_CENTER: fieldBuilder.buildEdmTypeField(
          'ProfitCenter',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link partnerCompany} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        PARTNER_COMPANY: fieldBuilder.buildEdmTypeField(
          'PartnerCompany',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link glAccount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        GL_ACCOUNT: fieldBuilder.buildEdmTypeField(
          'GLAccount',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link valueDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        VALUE_DATE: fieldBuilder.buildEdmTypeField(
          'ValueDate',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link caExchangeRate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_EXCHANGE_RATE: fieldBuilder.buildEdmTypeField(
          'CAExchangeRate',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link exchRateIsIndirectQuotation} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        EXCH_RATE_IS_INDIRECT_QUOTATION: fieldBuilder.buildEdmTypeField(
          'ExchRateIsIndirectQuotation',
          'Edm.Boolean',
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
         * Static representation of the {@link currency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CURRENCY: fieldBuilder.buildEdmTypeField(
          'Currency',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caAmountInLocalCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_AMOUNT_IN_LOCAL_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CAAmountInLocalCurrency',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caAmountInTransactionCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_AMOUNT_IN_TRANSACTION_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CAAmountInTransactionCurrency',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caAmountInSecondCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_AMOUNT_IN_SECOND_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CAAmountInSecondCurrency',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caAmountInThirdCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_AMOUNT_IN_THIRD_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CAAmountInThirdCurrency',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caAccountAssignmentCategory} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ACCOUNT_ASSIGNMENT_CATEGORY: fieldBuilder.buildEdmTypeField(
          'CAAccountAssignmentCategory',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caAccountAssignment} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ACCOUNT_ASSIGNMENT: fieldBuilder.buildEdmTypeField(
          'CAAccountAssignment',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link costCenter} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        COST_CENTER: fieldBuilder.buildEdmTypeField(
          'CostCenter',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link salesOrder} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SALES_ORDER: fieldBuilder.buildEdmTypeField(
          'SalesOrder',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link salesOrderItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SALES_ORDER_ITEM: fieldBuilder.buildEdmTypeField(
          'SalesOrderItem',
          'Edm.String',
          false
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
         * Static representation of the {@link caInternalPostingReasonCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_INTERNAL_POSTING_REASON_CODE: fieldBuilder.buildEdmTypeField(
          'CAInternalPostingReasonCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caNegativePostingControlCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_NEGATIVE_POSTING_CONTROL_CODE: fieldBuilder.buildEdmTypeField(
          'CANegativePostingControlCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caglPostingCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CAGL_POSTING_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CAGLPostingCurrency',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link ledgerGroup} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        LEDGER_GROUP: fieldBuilder.buildEdmTypeField(
          'LedgerGroup',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link profitabilitySegment2} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        PROFITABILITY_SEGMENT_2: fieldBuilder.buildEdmTypeField(
          'ProfitabilitySegment_2',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link profitabilitySegmentChanges} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        PROFITABILITY_SEGMENT_CHANGES: fieldBuilder.buildEdmTypeField(
          'ProfitabilitySegmentChanges',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link planningLevel} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        PLANNING_LEVEL: fieldBuilder.buildEdmTypeField(
          'PlanningLevel',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caRepetitionGroup} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_REPETITION_GROUP: fieldBuilder.buildEdmTypeField(
          'CARepetitionGroup',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caTransactionKeyAccountDetn} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TRANSACTION_KEY_ACCOUNT_DETN: fieldBuilder.buildEdmTypeField(
          'CATransactionKeyAccountDetn',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link conditionType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CONDITION_TYPE: fieldBuilder.buildEdmTypeField(
          'ConditionType',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caIsSeparateLineItemInGl} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_IS_SEPARATE_LINE_ITEM_IN_GL: fieldBuilder.buildEdmTypeField(
          'CAIsSeparateLineItemInGL',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link baseUnit} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        BASE_UNIT: fieldBuilder.buildEdmTypeField(
          'BaseUnit',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link taxCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        TAX_CODE: fieldBuilder.buildEdmTypeField(
          'TaxCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caSupplementaryTaxCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_SUPPLEMENTARY_TAX_CODE: fieldBuilder.buildEdmTypeField(
          'CASupplementaryTaxCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caWithholdingTaxSupplement} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_WITHHOLDING_TAX_SUPPLEMENT: fieldBuilder.buildEdmTypeField(
          'CAWithholdingTaxSupplement',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caOtherTaxCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_OTHER_TAX_CODE: fieldBuilder.buildEdmTypeField(
          'CAOtherTaxCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caGroupingCodeForTaxItems} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_GROUPING_CODE_FOR_TAX_ITEMS: fieldBuilder.buildEdmTypeField(
          'CAGroupingCodeForTaxItems',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link taxJurisdiction} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        TAX_JURISDICTION: fieldBuilder.buildEdmTypeField(
          'TaxJurisdiction',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caEnteredTaxJurisdictionCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ENTERED_TAX_JURISDICTION_CODE: fieldBuilder.buildEdmTypeField(
          'CAEnteredTaxJurisdictionCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caTaxJurisdictionLevelCounter} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_JURISDICTION_LEVEL_COUNTER: fieldBuilder.buildEdmTypeField(
          'CATaxJurisdictionLevelCounter',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caTaxExceptionId} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_EXCEPTION_ID: fieldBuilder.buildEdmTypeField(
          'CATaxExceptionID',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caTaxDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_DATE: fieldBuilder.buildEdmTypeField(
          'CATaxDate',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link caTaxBaseAmountInLocalCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_BASE_AMOUNT_IN_LOCAL_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CATaxBaseAmountInLocalCurrency',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caTaxBaseAmount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_BASE_AMOUNT: fieldBuilder.buildEdmTypeField(
          'CATaxBaseAmount',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caNonDeductibleTxAmtInDocCrcy} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_NON_DEDUCTIBLE_TX_AMT_IN_DOC_CRCY: fieldBuilder.buildEdmTypeField(
          'CANonDeductibleTxAmtInDocCrcy',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caNonDeductibleTxAmtInLoclCrcy} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_NON_DEDUCTIBLE_TX_AMT_IN_LOCL_CRCY: fieldBuilder.buildEdmTypeField(
          'CANonDeductibleTxAmtInLoclCrcy',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caContainsNonDeductibleInptTax} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CONTAINS_NON_DEDUCTIBLE_INPT_TAX: fieldBuilder.buildEdmTypeField(
          'CAContainsNonDeductibleInptTax',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caTaxRate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_RATE: fieldBuilder.buildEdmTypeField(
          'CATaxRate',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link grossIncomeTaxActivityCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        GROSS_INCOME_TAX_ACTIVITY_CODE: fieldBuilder.buildEdmTypeField(
          'GrossIncomeTaxActivityCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link employmentTaxDistributionType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        EMPLOYMENT_TAX_DISTRIBUTION_TYPE: fieldBuilder.buildEdmTypeField(
          'EmploymentTaxDistributionType',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caTaxPortionInLocalCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_PORTION_IN_LOCAL_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CATaxPortionInLocalCurrency',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caTaxPortionInTransCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_PORTION_IN_TRANS_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CATaxPortionInTransCurrency',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caTaxIsCalculatedExternally} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_IS_CALCULATED_EXTERNALLY: fieldBuilder.buildEdmTypeField(
          'CATaxIsCalculatedExternally',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link caAltvExchangeRateSetCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ALTV_EXCHANGE_RATE_SET_CODE: fieldBuilder.buildEdmTypeField(
          'CAAltvExchangeRateSetCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caIsCashFlowItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_IS_CASH_FLOW_ITEM: fieldBuilder.buildEdmTypeField(
          'CAIsCashFlowItem',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link caCashFlowAccount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CASH_FLOW_ACCOUNT: fieldBuilder.buildEdmTypeField(
          'CACashFlowAccount',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caCashFlowCompanyCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CASH_FLOW_COMPANY_CODE: fieldBuilder.buildEdmTypeField(
          'CACashFlowCompanyCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link houseBank} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        HOUSE_BANK: fieldBuilder.buildEdmTypeField(
          'HouseBank',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link houseBankAccount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        HOUSE_BANK_ACCOUNT: fieldBuilder.buildEdmTypeField(
          'HouseBankAccount',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link quantitySignCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        QUANTITY_SIGN_CODE: fieldBuilder.buildEdmTypeField(
          'QuantitySignCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link bankStatementShortId} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        BANK_STATEMENT_SHORT_ID: fieldBuilder.buildEdmTypeField(
          'BankStatementShortID',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link bankStatementItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        BANK_STATEMENT_ITEM: fieldBuilder.buildEdmTypeField(
          'BankStatementItem',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link cashManagementLinkType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CASH_MANAGEMENT_LINK_TYPE: fieldBuilder.buildEdmTypeField(
          'CashManagementLinkType',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link cashManagementLink} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CASH_MANAGEMENT_LINK: fieldBuilder.buildEdmTypeField(
          'CashManagementLink',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caItmIsCreatedByPostgInterface} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ITM_IS_CREATED_BY_POSTG_INTERFACE: fieldBuilder.buildEdmTypeField(
          'CAItmIsCreatedByPostgInterface',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link caStatusOfEuroConversion} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_STATUS_OF_EURO_CONVERSION: fieldBuilder.buildEdmTypeField(
          'CAStatusOfEuroConversion',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caProfitAnalysisUpdtIsDirect} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_PROFIT_ANALYSIS_UPDT_IS_DIRECT: fieldBuilder.buildEdmTypeField(
          'CAProfitAnalysisUpdtIsDirect',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link caInvcgGroupingKey} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_INVCG_GROUPING_KEY: fieldBuilder.buildEdmTypeField(
          'CAInvcgGroupingKey',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caCtrlFieldForAcctAssgmtDistr} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CTRL_FIELD_FOR_ACCT_ASSGMT_DISTR: fieldBuilder.buildEdmTypeField(
          'CACtrlFieldForAcctAssgmtDistr',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caUpdateMethodForFundsMgmt} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_UPDATE_METHOD_FOR_FUNDS_MGMT: fieldBuilder.buildEdmTypeField(
          'CAUpdateMethodForFundsMgmt',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link originalFinancialMgmtArea} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ORIGINAL_FINANCIAL_MGMT_AREA: fieldBuilder.buildEdmTypeField(
          'OriginalFinancialMgmtArea',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link origlYearForFinMgmtAcctAssgmt} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ORIGL_YEAR_FOR_FIN_MGMT_ACCT_ASSGMT: fieldBuilder.buildEdmTypeField(
          'OriglYearForFinMgmtAcctAssgmt',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link earmarkedFundsDocument} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        EARMARKED_FUNDS_DOCUMENT: fieldBuilder.buildEdmTypeField(
          'EarmarkedFundsDocument',
          'Edm.String',
          false
        ),
        ...this.navigationPropertyFields,
        /**
         *
         * All fields selector.
         */
        ALL_FIELDS: new AllFields('*', GlItem)
      };
    }

    return this._schema;
  }
}
