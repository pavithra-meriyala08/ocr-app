/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */

import { BpItem } from './BpItem';
import { BpItemRequestBuilder } from './BpItemRequestBuilder';
import { BpItemBusLockApi } from './BpItemBusLockApi';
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
  OneToManyLink,
  OneToOneLink
} from '@sap-cloud-sdk/odata-v4';
export declare class BpItemApi<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> implements EntityApi<BpItem<DeSerializersT>, DeSerializersT> {
  deSerializers: DeSerializersT;
  private constructor();
  /**
   * Do not use this method or the constructor directly.
   * Use the service function as described in the documentation to get an API instance.
   */
  static _privateFactory<
    DeSerializersT extends DeSerializers = DefaultDeSerializers
  >(deSerializers?: DeSerializersT): BpItemApi<DeSerializersT>;
  private navigationPropertyFields;
  _addNavigationProperties(
    linkedApis: [
      BpItemBusLockApi<DeSerializersT>,
      DocumentHeaderApi<DeSerializersT>
    ]
  ): this;
  entityConstructor: any;
  requestBuilder(): BpItemRequestBuilder<DeSerializersT>;
  entityBuilder(): EntityBuilderType<BpItem<DeSerializersT>, DeSerializersT>;
  customField<NullableT extends boolean = false>(
    fieldName: string,
    isNullable?: NullableT
  ): CustomField<BpItem<DeSerializersT>, DeSerializersT, NullableT>;
  private _fieldBuilder?;
  get fieldBuilder(): FieldBuilder<any, DeSerializersT>;
  private _schema?;
  get schema(): {
    CA_DOCUMENT_NUMBER: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_REPETITION_ITEM_NUMBER: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CABP_ITEM_NUMBER: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_SUB_ITEM_NUMBER: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    COMPANY_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    BUSINESS_AREA: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    BUSINESS_PLACE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    SEGMENT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    PROFIT_CENTER: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    DIVISION: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    PERSONNEL_NUMBER: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    PARTNER_COMPANY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    BUSINESS_PARTNER: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CONTRACT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_PROVIDER_CONTRACT_ITEM_NUMBER: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_ADDITIONAL_CONTRACT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CONTRACT_ACCOUNT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_SUB_APPLICATION: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    ALTV_CONTRACT_ACCT_FOR_COLLV_BILLS: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_RECONCILIATION_ACCOUNT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_APPLICATION_AREA: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_MAIN_TRANSACTION: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_SUB_TRANSACTION: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_ACCOUNT_DETERMINATION_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_DOUBTFUL_OR_VALUE_ADJMT_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_ACCOUNT_ASSIGNMENT_CATEGORY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_ACCOUNT_ASSIGNMENT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_DOCUMENT_TYPE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_IS_DOWN_PAYMENT_REQUEST: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_ITEM_IS_ONLY_FOR_SETTLEMENT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_STATISTICAL_ITEM_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CABP_ITEM_TEXT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_NUMBER_OF_REPETITION_ITEMS: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_REPETITION_GROUP: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_START_DATE_OF_BILLING_PERIOD: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_END_DATE_OF_BILLING_PERIOD: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_GROUPING_CODE_FOR_BP_ITEMS: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_PERIOD_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CHANGE_IS_FORBIDDEN: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_INTEREST_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_ROUNDING_ITEM_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_RECEIVING_COUNTRY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_INTERNAL_POSTING_REASON_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_WORKFLOW_CHECK_REASON: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_WORKFLOW_CHECK_PROCESS: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_NEGATIVE_POSTING_CONTROL_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_PARTNER_SETTLEMENT_STATUS: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_IS_PART_OF_JOINT_LIABILITY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_DOCUMENT_ORIGIN_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_SUBSTITUTE_DOCUMENT_NUMBER: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_SUBSTITUTE_DOCUMENT_CATEGORY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_STATISTICAL_CODE_OF_ORIGIN_ITEM: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_DOCUMENT_NUMBER_OF_ORIGIN_ITEM: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_REFERENCE_DOCUMENT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    DOCUMENT_DATE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_POSTING_DATE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_NET_DUE_DATE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_DEFERRAL_DATE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    TRANSACTION_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    COMPANY_CODE_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    ADDITIONAL_CURRENCY_1: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    ADDITIONAL_CURRENCY_2: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_EXCHANGE_RATE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    EXCH_RATE_IS_INDIRECT_QUOTATION: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_AMOUNT_IN_LOCAL_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_AMOUNT_IN_TRANSACTION_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_AMOUNT_IN_SECOND_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_AMOUNT_IN_THIRD_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_CASH_DISCOUNT_DUE_DATE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_CASH_DISCOUNT_RATE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_ELIGIBLE_AMOUNT_FOR_CSH_DISCOUNT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_CASH_DISC_AMOUNT_IN_CLEARING_CRCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    TAX_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_SUPPLEMENTARY_TAX_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_TAX_AMOUNT_IN_LOCAL_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_TAX_AMOUNT_IN_TRANS_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_TAX_AMOUNT_IN_SECOND_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_TAX_AMOUNT_IN_THIRD_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_DOWN_PAYMENT_TAX_ACCOUNT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_DOWN_PAYMENT_OFFSET_TAX_ACCOUNT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    TAX_JURISDICTION: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_TAX_DATE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    WITHHOLDING_TAX_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_WITHHOLDING_TAX_SUPPLEMENT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_WITHHOLDING_TAX_CATEGORY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_BASE_AMOUNT_FOR_WITHHOLDING_TAX: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_WITHHOLDING_TAX_AMOUNT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_WITHHOLDING_TAX_PERCENTAGE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    WITHHOLDING_TAX_CERTIFICATE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_OTHER_TAX_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_GROUPING_CODE_FOR_TAX_ITEMS: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_TAX_PORTION_IN_LOCAL_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_TAX_PORTION_IN_TRANS_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_TAX_IS_CALCULATED_EXTERNALLY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_PAYMENT_METHOD: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_PAYMENT_COMPANY_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_GROUPING_FOR_PAYMENT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_PAYMENT_SPECIFICATION_CATEGORY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CLEARING_STATUS: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CLEARING_DATE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_CLEARING_DOCUMENT_NUMBER: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_POSTING_DATE_OF_CLEARING_DOC: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_CLEARING_REASON: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CLEARING_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CLEARING_AMOUNT_IN_CLEARING_CRCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_TAX_AMOUNT_IN_CLEARING_CRCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_VALUE_DATE_FOR_CLEARING: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CA_CLEARING_RESTRICTION_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CLEARING_POSTING_IS_RESET: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_ITEM_IS_WITHDRAWN: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_ITEM_IS_EXCLUDED_FROM_DUNNING: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_DUNNING_PROCEDURE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_GRPG_CODE_FOR_TRANSF_TO_COLL_AGCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_IS_INCLUDED_IN_COLLECTION_CASE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CASH_PLANNING_GROUP: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    PLANNING_LEVEL: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_ADDITIONAL_DAYS_FOR_CASH_MGMT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    PLANNED_AMT_IN_TRANSACTION_CRCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_ALTV_BP_FOR_PAYMENT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_BANK_OF_ALTV_BP_FOR_PAYMENT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_ADDRESS_OF_ALTV_BP_FOR_PAYMENT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CARD_OF_ALTV_BP_FOR_PAYMENT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CAGL_POSTING_CURRENCY: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CAGL_POSTING_AMOUNT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CAGL_POSTING_TAX_AMOUNT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Decimal',
      false,
      true
    >;
    CA_IS_SEPARATE_LINE_ITEM_IN_GL: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_IS_CASH_FLOW_ITEM: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Boolean',
      false,
      true
    >;
    CA_CASH_FLOW_ACCOUNT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CASH_FLOW_COMPANY_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_PAYMENT_PRE_NOTIFICATION_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CASEPA_PRE_NOTIFICATION_NUMBER: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CASEPA_PRE_NOTIF_ORIGIN_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CASEPA_PRE_NOTIF_EXECUTION_DATE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.Date',
      true,
      true
    >;
    CASEPA_PRE_NOTIFICATION_RQMT_CODE: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_REVENUE_DISTR_FINAL_RECIPIENT: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_REVENUE_DISTR_CURRENT_STATUS: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_REVENUE_DISTR_LAST_STATUS: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_CURRENT_FACTORING_STATUS_OF_RBL: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    CA_FACTORING_CHECK_STS_FOR_CLRG_INFO: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    SEPA_MANDATE_CA_INTERNAL_ID: OrderableEdmTypeField<
      BpItem<DeSerializers>,
      DeSerializersT,
      'Edm.String',
      false,
      true
    >;
    SAP_MESSAGES: CollectionField<
      BpItem<DeSerializers>,
      DeSerializersT,
      Sap_Message,
      false,
      true
    >;
    /**
     * Static representation of the one-to-many navigation property {@link bpItemBusLock} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    BP_ITEM_BUS_LOCK: OneToManyLink<
      BpItem<DeSerializersT>,
      DeSerializersT,
      BpItemBusLockApi<DeSerializersT>
    >;
    /**
     * Static representation of the one-to-one navigation property {@link docHeader} for query construction.
     * Use to reference this property in query operations such as 'select' in the fluent request API.
     */
    DOC_HEADER: OneToOneLink<
      BpItem<DeSerializersT>,
      DeSerializersT,
      DocumentHeaderApi<DeSerializersT>
    >;
    ALL_FIELDS: AllFields<BpItem<DeSerializers>>;
  };
}
