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
  DefaultDeSerializers,
  DeSerializers,
  AllFields,
  EntityBuilderType,
  EntityApi,
  FieldBuilder,
  OrderableEdmTypeField,
  OneToOneLink
} from '@sap-cloud-sdk/odata-v4';
export declare class GlItemApi<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> implements EntityApi<GlItem<DeSerializersT>, DeSerializersT> {
  deSerializers: DeSerializersT;
  private constructor();
  /**
   * Do not use this method or the constructor directly.
   * Use the service function as described in the documentation to get an API instance.
   */
  static _privateFactory<
    DeSerializersT extends DeSerializers = DefaultDeSerializers
  >(deSerializers?: DeSerializersT): GlItemApi<DeSerializersT>;
  private navigationPropertyFields;
  _addNavigationProperties(
    linkedApis: [DocumentHeaderApi<DeSerializersT>]
  ): this;
  entityConstructor: any;
  requestBuilder(): GlItemRequestBuilder<DeSerializersT>;
  entityBuilder(): EntityBuilderType<GlItem<DeSerializersT>, DeSerializersT>;
  customField<NullableT extends boolean = false>(
    fieldName: string,
    isNullable?: NullableT
  ): CustomField<GlItem<DeSerializersT>, DeSerializersT, NullableT>;
  private _fieldBuilder?;
  get fieldBuilder(): FieldBuilder<any, DeSerializersT>;
  private _schema?;
  get schema(): {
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
}
