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
  OneToManyLink,
  OneToOneLink
} from '@sap-cloud-sdk/odata-v4';
export class BpItemApi<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> implements EntityApi<BpItem<DeSerializersT>, DeSerializersT> {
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
  ): BpItemApi<DeSerializersT> {
    return new BpItemApi(deSerializers);
  }

  private navigationPropertyFields!: {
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
  };

  _addNavigationProperties(
    linkedApis: [
      BpItemBusLockApi<DeSerializersT>,
      DocumentHeaderApi<DeSerializersT>
    ]
  ): this {
    this.navigationPropertyFields = {
      BP_ITEM_BUS_LOCK: new OneToManyLink(
        '_BPItemBusLock',
        this,
        linkedApis[0]
      ),
      DOC_HEADER: new OneToOneLink('_DocHeader', this, linkedApis[1])
    };
    return this;
  }

  entityConstructor = BpItem;

  requestBuilder(): BpItemRequestBuilder<DeSerializersT> {
    return new BpItemRequestBuilder<DeSerializersT>(this);
  }

  entityBuilder(): EntityBuilderType<BpItem<DeSerializersT>, DeSerializersT> {
    return entityBuilder<BpItem<DeSerializersT>, DeSerializersT>(this);
  }

  customField<NullableT extends boolean = false>(
    fieldName: string,
    isNullable: NullableT = false as NullableT
  ): CustomField<BpItem<DeSerializersT>, DeSerializersT, NullableT> {
    return new CustomField(
      fieldName,
      this.entityConstructor,
      this.deSerializers,
      isNullable
    ) as any;
  }

  private _fieldBuilder?: FieldBuilder<typeof BpItem, DeSerializersT>;
  get fieldBuilder() {
    if (!this._fieldBuilder) {
      this._fieldBuilder = new FieldBuilder(BpItem, this.deSerializers);
    }
    return this._fieldBuilder;
  }

  private _schema?: {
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
         * Static representation of the {@link division} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        DIVISION: fieldBuilder.buildEdmTypeField(
          'Division',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link personnelNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        PERSONNEL_NUMBER: fieldBuilder.buildEdmTypeField(
          'PersonnelNumber',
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
         * Static representation of the {@link businessPartner} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        BUSINESS_PARTNER: fieldBuilder.buildEdmTypeField(
          'BusinessPartner',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caContract} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CONTRACT: fieldBuilder.buildEdmTypeField(
          'CAContract',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caProviderContractItemNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_PROVIDER_CONTRACT_ITEM_NUMBER: fieldBuilder.buildEdmTypeField(
          'CAProviderContractItemNumber',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caAdditionalContract} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ADDITIONAL_CONTRACT: fieldBuilder.buildEdmTypeField(
          'CAAdditionalContract',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link contractAccount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CONTRACT_ACCOUNT: fieldBuilder.buildEdmTypeField(
          'ContractAccount',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caSubApplication} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_SUB_APPLICATION: fieldBuilder.buildEdmTypeField(
          'CASubApplication',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link altvContractAcctForCollvBills} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ALTV_CONTRACT_ACCT_FOR_COLLV_BILLS: fieldBuilder.buildEdmTypeField(
          'AltvContractAcctForCollvBills',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caReconciliationAccount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_RECONCILIATION_ACCOUNT: fieldBuilder.buildEdmTypeField(
          'CAReconciliationAccount',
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
         * Static representation of the {@link caMainTransaction} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_MAIN_TRANSACTION: fieldBuilder.buildEdmTypeField(
          'CAMainTransaction',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caSubTransaction} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_SUB_TRANSACTION: fieldBuilder.buildEdmTypeField(
          'CASubTransaction',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caAccountDeterminationCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ACCOUNT_DETERMINATION_CODE: fieldBuilder.buildEdmTypeField(
          'CAAccountDeterminationCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caDoubtfulOrValueAdjmtCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOUBTFUL_OR_VALUE_ADJMT_CODE: fieldBuilder.buildEdmTypeField(
          'CADoubtfulOrValueAdjmtCode',
          'Edm.String',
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
         * Static representation of the {@link caDocumentType} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOCUMENT_TYPE: fieldBuilder.buildEdmTypeField(
          'CADocumentType',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caIsDownPaymentRequest} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_IS_DOWN_PAYMENT_REQUEST: fieldBuilder.buildEdmTypeField(
          'CAIsDownPaymentRequest',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link caItemIsOnlyForSettlement} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ITEM_IS_ONLY_FOR_SETTLEMENT: fieldBuilder.buildEdmTypeField(
          'CAItemIsOnlyForSettlement',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caStatisticalItemCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_STATISTICAL_ITEM_CODE: fieldBuilder.buildEdmTypeField(
          'CAStatisticalItemCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link cabpItemText} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CABP_ITEM_TEXT: fieldBuilder.buildEdmTypeField(
          'CABPItemText',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caNumberOfRepetitionItems} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_NUMBER_OF_REPETITION_ITEMS: fieldBuilder.buildEdmTypeField(
          'CANumberOfRepetitionItems',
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
         * Static representation of the {@link caStartDateOfBillingPeriod} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_START_DATE_OF_BILLING_PERIOD: fieldBuilder.buildEdmTypeField(
          'CAStartDateOfBillingPeriod',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link caEndDateOfBillingPeriod} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_END_DATE_OF_BILLING_PERIOD: fieldBuilder.buildEdmTypeField(
          'CAEndDateOfBillingPeriod',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link caGroupingCodeForBpItems} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_GROUPING_CODE_FOR_BP_ITEMS: fieldBuilder.buildEdmTypeField(
          'CAGroupingCodeForBPItems',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caPeriodCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_PERIOD_CODE: fieldBuilder.buildEdmTypeField(
          'CAPeriodCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caChangeIsForbidden} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CHANGE_IS_FORBIDDEN: fieldBuilder.buildEdmTypeField(
          'CAChangeIsForbidden',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link caInterestCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_INTEREST_CODE: fieldBuilder.buildEdmTypeField(
          'CAInterestCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caRoundingItemCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ROUNDING_ITEM_CODE: fieldBuilder.buildEdmTypeField(
          'CARoundingItemCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caReceivingCountry} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_RECEIVING_COUNTRY: fieldBuilder.buildEdmTypeField(
          'CAReceivingCountry',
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
         * Static representation of the {@link caNegativePostingControlCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_NEGATIVE_POSTING_CONTROL_CODE: fieldBuilder.buildEdmTypeField(
          'CANegativePostingControlCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caPartnerSettlementStatus} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_PARTNER_SETTLEMENT_STATUS: fieldBuilder.buildEdmTypeField(
          'CAPartnerSettlementStatus',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caIsPartOfJointLiability} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_IS_PART_OF_JOINT_LIABILITY: fieldBuilder.buildEdmTypeField(
          'CAIsPartOfJointLiability',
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
         * Static representation of the {@link caSubstituteDocumentNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_SUBSTITUTE_DOCUMENT_NUMBER: fieldBuilder.buildEdmTypeField(
          'CASubstituteDocumentNumber',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caSubstituteDocumentCategory} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_SUBSTITUTE_DOCUMENT_CATEGORY: fieldBuilder.buildEdmTypeField(
          'CASubstituteDocumentCategory',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caStatisticalCodeOfOriginItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_STATISTICAL_CODE_OF_ORIGIN_ITEM: fieldBuilder.buildEdmTypeField(
          'CAStatisticalCodeOfOriginItem',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caDocumentNumberOfOriginItem} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOCUMENT_NUMBER_OF_ORIGIN_ITEM: fieldBuilder.buildEdmTypeField(
          'CADocumentNumberOfOriginItem',
          'Edm.String',
          false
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
         * Static representation of the {@link caNetDueDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_NET_DUE_DATE: fieldBuilder.buildEdmTypeField(
          'CANetDueDate',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link caDeferralDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DEFERRAL_DATE: fieldBuilder.buildEdmTypeField(
          'CADeferralDate',
          'Edm.Date',
          true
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
         * Static representation of the {@link companyCodeCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        COMPANY_CODE_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CompanyCodeCurrency',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link additionalCurrency1} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ADDITIONAL_CURRENCY_1: fieldBuilder.buildEdmTypeField(
          'AdditionalCurrency1',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link additionalCurrency2} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        ADDITIONAL_CURRENCY_2: fieldBuilder.buildEdmTypeField(
          'AdditionalCurrency2',
          'Edm.String',
          false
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
         * Static representation of the {@link caCashDiscountDueDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CASH_DISCOUNT_DUE_DATE: fieldBuilder.buildEdmTypeField(
          'CACashDiscountDueDate',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link caCashDiscountRate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CASH_DISCOUNT_RATE: fieldBuilder.buildEdmTypeField(
          'CACashDiscountRate',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caEligibleAmountForCshDiscount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ELIGIBLE_AMOUNT_FOR_CSH_DISCOUNT: fieldBuilder.buildEdmTypeField(
          'CAEligibleAmountForCshDiscount',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caCashDiscAmountInClearingCrcy} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CASH_DISC_AMOUNT_IN_CLEARING_CRCY: fieldBuilder.buildEdmTypeField(
          'CACashDiscAmountInClearingCrcy',
          'Edm.Decimal',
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
         * Static representation of the {@link caTaxAmountInLocalCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_AMOUNT_IN_LOCAL_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CATaxAmountInLocalCurrency',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caTaxAmountInTransCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_AMOUNT_IN_TRANS_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CATaxAmountInTransCurrency',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caTaxAmountInSecondCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_AMOUNT_IN_SECOND_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CATaxAmountInSecondCurrency',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caTaxAmountInThirdCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_AMOUNT_IN_THIRD_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CATaxAmountInThirdCurrency',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caDownPaymentTaxAccount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOWN_PAYMENT_TAX_ACCOUNT: fieldBuilder.buildEdmTypeField(
          'CADownPaymentTaxAccount',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caDownPaymentOffsetTaxAccount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DOWN_PAYMENT_OFFSET_TAX_ACCOUNT: fieldBuilder.buildEdmTypeField(
          'CADownPaymentOffsetTaxAccount',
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
         * Static representation of the {@link caTaxDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_DATE: fieldBuilder.buildEdmTypeField(
          'CATaxDate',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link withholdingTaxCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        WITHHOLDING_TAX_CODE: fieldBuilder.buildEdmTypeField(
          'WithholdingTaxCode',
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
         * Static representation of the {@link caWithholdingTaxCategory} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_WITHHOLDING_TAX_CATEGORY: fieldBuilder.buildEdmTypeField(
          'CAWithholdingTaxCategory',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caBaseAmountForWithholdingTax} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_BASE_AMOUNT_FOR_WITHHOLDING_TAX: fieldBuilder.buildEdmTypeField(
          'CABaseAmountForWithholdingTax',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caWithholdingTaxAmount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_WITHHOLDING_TAX_AMOUNT: fieldBuilder.buildEdmTypeField(
          'CAWithholdingTaxAmount',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caWithholdingTaxPercentage} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_WITHHOLDING_TAX_PERCENTAGE: fieldBuilder.buildEdmTypeField(
          'CAWithholdingTaxPercentage',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link withholdingTaxCertificate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        WITHHOLDING_TAX_CERTIFICATE: fieldBuilder.buildEdmTypeField(
          'WithholdingTaxCertificate',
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
         * Static representation of the {@link caPaymentMethod} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_PAYMENT_METHOD: fieldBuilder.buildEdmTypeField(
          'CAPaymentMethod',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caPaymentCompanyCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_PAYMENT_COMPANY_CODE: fieldBuilder.buildEdmTypeField(
          'CAPaymentCompanyCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caGroupingForPayment} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_GROUPING_FOR_PAYMENT: fieldBuilder.buildEdmTypeField(
          'CAGroupingForPayment',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caPaymentSpecificationCategory} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_PAYMENT_SPECIFICATION_CATEGORY: fieldBuilder.buildEdmTypeField(
          'CAPaymentSpecificationCategory',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caClearingStatus} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CLEARING_STATUS: fieldBuilder.buildEdmTypeField(
          'CAClearingStatus',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caClearingDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CLEARING_DATE: fieldBuilder.buildEdmTypeField(
          'CAClearingDate',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link caClearingDocumentNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CLEARING_DOCUMENT_NUMBER: fieldBuilder.buildEdmTypeField(
          'CAClearingDocumentNumber',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caPostingDateOfClearingDoc} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_POSTING_DATE_OF_CLEARING_DOC: fieldBuilder.buildEdmTypeField(
          'CAPostingDateOfClearingDoc',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link caClearingReason} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CLEARING_REASON: fieldBuilder.buildEdmTypeField(
          'CAClearingReason',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caClearingCurrency} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CLEARING_CURRENCY: fieldBuilder.buildEdmTypeField(
          'CAClearingCurrency',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caClearingAmountInClearingCrcy} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CLEARING_AMOUNT_IN_CLEARING_CRCY: fieldBuilder.buildEdmTypeField(
          'CAClearingAmountInClearingCrcy',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caTaxAmountInClearingCrcy} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_TAX_AMOUNT_IN_CLEARING_CRCY: fieldBuilder.buildEdmTypeField(
          'CATaxAmountInClearingCrcy',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caValueDateForClearing} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_VALUE_DATE_FOR_CLEARING: fieldBuilder.buildEdmTypeField(
          'CAValueDateForClearing',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link caClearingRestrictionCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CLEARING_RESTRICTION_CODE: fieldBuilder.buildEdmTypeField(
          'CAClearingRestrictionCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caClearingPostingIsReset} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CLEARING_POSTING_IS_RESET: fieldBuilder.buildEdmTypeField(
          'CAClearingPostingIsReset',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link caItemIsWithdrawn} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ITEM_IS_WITHDRAWN: fieldBuilder.buildEdmTypeField(
          'CAItemIsWithdrawn',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link caItemIsExcludedFromDunning} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ITEM_IS_EXCLUDED_FROM_DUNNING: fieldBuilder.buildEdmTypeField(
          'CAItemIsExcludedFromDunning',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link caDunningProcedure} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_DUNNING_PROCEDURE: fieldBuilder.buildEdmTypeField(
          'CADunningProcedure',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caGrpgCodeForTransfToCollAgcy} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_GRPG_CODE_FOR_TRANSF_TO_COLL_AGCY: fieldBuilder.buildEdmTypeField(
          'CAGrpgCodeForTransfToCollAgcy',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caIsIncludedInCollectionCase} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_IS_INCLUDED_IN_COLLECTION_CASE: fieldBuilder.buildEdmTypeField(
          'CAIsIncludedInCollectionCase',
          'Edm.Boolean',
          false
        ),
        /**
         * Static representation of the {@link cashPlanningGroup} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CASH_PLANNING_GROUP: fieldBuilder.buildEdmTypeField(
          'CashPlanningGroup',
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
         * Static representation of the {@link caAdditionalDaysForCashMgmt} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ADDITIONAL_DAYS_FOR_CASH_MGMT: fieldBuilder.buildEdmTypeField(
          'CAAdditionalDaysForCashMgmt',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link plannedAmtInTransactionCrcy} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        PLANNED_AMT_IN_TRANSACTION_CRCY: fieldBuilder.buildEdmTypeField(
          'PlannedAmtInTransactionCrcy',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caAltvBpForPayment} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ALTV_BP_FOR_PAYMENT: fieldBuilder.buildEdmTypeField(
          'CAAltvBPForPayment',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caBankOfAltvBpForPayment} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_BANK_OF_ALTV_BP_FOR_PAYMENT: fieldBuilder.buildEdmTypeField(
          'CABankOfAltvBPForPayment',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caAddressOfAltvBpForPayment} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_ADDRESS_OF_ALTV_BP_FOR_PAYMENT: fieldBuilder.buildEdmTypeField(
          'CAAddressOfAltvBPForPayment',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caCardOfAltvBpForPayment} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CARD_OF_ALTV_BP_FOR_PAYMENT: fieldBuilder.buildEdmTypeField(
          'CACardOfAltvBPForPayment',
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
         * Static representation of the {@link caglPostingAmount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CAGL_POSTING_AMOUNT: fieldBuilder.buildEdmTypeField(
          'CAGLPostingAmount',
          'Edm.Decimal',
          false
        ),
        /**
         * Static representation of the {@link caglPostingTaxAmount} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CAGL_POSTING_TAX_AMOUNT: fieldBuilder.buildEdmTypeField(
          'CAGLPostingTaxAmount',
          'Edm.Decimal',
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
         * Static representation of the {@link caPaymentPreNotificationCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_PAYMENT_PRE_NOTIFICATION_CODE: fieldBuilder.buildEdmTypeField(
          'CAPaymentPreNotificationCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link casepaPreNotificationNumber} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CASEPA_PRE_NOTIFICATION_NUMBER: fieldBuilder.buildEdmTypeField(
          'CASEPAPreNotificationNumber',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link casepaPreNotifOriginCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CASEPA_PRE_NOTIF_ORIGIN_CODE: fieldBuilder.buildEdmTypeField(
          'CASEPAPreNotifOriginCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link casepaPreNotifExecutionDate} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CASEPA_PRE_NOTIF_EXECUTION_DATE: fieldBuilder.buildEdmTypeField(
          'CASEPAPreNotifExecutionDate',
          'Edm.Date',
          true
        ),
        /**
         * Static representation of the {@link casepaPreNotificationRqmtCode} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CASEPA_PRE_NOTIFICATION_RQMT_CODE: fieldBuilder.buildEdmTypeField(
          'CASEPAPreNotificationRqmtCode',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caRevenueDistrFinalRecipient} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_REVENUE_DISTR_FINAL_RECIPIENT: fieldBuilder.buildEdmTypeField(
          'CARevenueDistrFinalRecipient',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caRevenueDistrCurrentStatus} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_REVENUE_DISTR_CURRENT_STATUS: fieldBuilder.buildEdmTypeField(
          'CARevenueDistrCurrentStatus',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caRevenueDistrLastStatus} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_REVENUE_DISTR_LAST_STATUS: fieldBuilder.buildEdmTypeField(
          'CARevenueDistrLastStatus',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caCurrentFactoringStatusOfRbl} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_CURRENT_FACTORING_STATUS_OF_RBL: fieldBuilder.buildEdmTypeField(
          'CACurrentFactoringStatusOfRbl',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link caFactoringCheckStsForClrgInfo} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        CA_FACTORING_CHECK_STS_FOR_CLRG_INFO: fieldBuilder.buildEdmTypeField(
          'CAFactoringCheckStsForClrgInfo',
          'Edm.String',
          false
        ),
        /**
         * Static representation of the {@link sepaMandateCaInternalId} property for query construction.
         * Use to reference this property in query operations such as 'select' in the fluent request API.
         */
        SEPA_MANDATE_CA_INTERNAL_ID: fieldBuilder.buildEdmTypeField(
          'SEPAMandateCAInternalID',
          'Edm.String',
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
        ALL_FIELDS: new AllFields('*', BpItem)
      };
    }

    return this._schema;
  }
}
