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
import type { GlItemApi } from './GlItemApi';
import { DocumentHeader, DocumentHeaderType } from './DocumentHeader';

/**
 * This class represents the entity "GLItem" of service "com.sap.gateway.srvd_a2x.api_cadocumentmanage.v0001".
 */
export class GlItem<T extends DeSerializers = DefaultDeSerializers>
  extends Entity
  implements GlItemType<T>
{
  /**
   * Technical entity name for GlItem.
   */
  static override _entityName = 'GLItem';
  /**
   * Default url path for the according service.
   */
  static override _defaultBasePath = '/';
  /**
   * All key fields of the GlItem entity.
   */
  static _keys = ['CADocumentNumber', 'CAGLItemNumber'];
  /**
   * Ca Document Number.
   * Maximum length: 12.
   */
  declare caDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Cagl Item Number.
   * Maximum length: 4.
   */
  declare caglItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Company Code.
   * Maximum length: 4.
   */
  declare companyCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Business Area.
   * Maximum length: 4.
   */
  declare businessArea: DeserializedType<T, 'Edm.String'>;
  /**
   * Business Place.
   * Maximum length: 4.
   */
  declare businessPlace: DeserializedType<T, 'Edm.String'>;
  /**
   * Segment.
   * Maximum length: 10.
   */
  declare segment: DeserializedType<T, 'Edm.String'>;
  /**
   * Profit Center.
   * Maximum length: 10.
   */
  declare profitCenter: DeserializedType<T, 'Edm.String'>;
  /**
   * Partner Company.
   * Maximum length: 6.
   */
  declare partnerCompany: DeserializedType<T, 'Edm.String'>;
  /**
   * Gl Account.
   * Maximum length: 10.
   */
  declare glAccount: DeserializedType<T, 'Edm.String'>;
  /**
   * Value Date.
   * @nullable
   */
  declare valueDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Exchange Rate.
   */
  declare caExchangeRate: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Exch Rate Is Indirect Quotation.
   */
  declare exchRateIsIndirectQuotation: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Transaction Currency.
   * Maximum length: 3.
   */
  declare transactionCurrency: DeserializedType<T, 'Edm.String'>;
  /**
   * Currency.
   * Maximum length: 3.
   */
  declare currency: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Amount In Local Currency.
   */
  declare caAmountInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Amount In Transaction Currency.
   */
  declare caAmountInTransactionCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Amount In Second Currency.
   */
  declare caAmountInSecondCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Amount In Third Currency.
   */
  declare caAmountInThirdCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Account Assignment Category.
   * Maximum length: 2.
   */
  declare caAccountAssignmentCategory: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Account Assignment.
   * Maximum length: 50.
   */
  declare caAccountAssignment: DeserializedType<T, 'Edm.String'>;
  /**
   * Cost Center.
   * Maximum length: 10.
   */
  declare costCenter: DeserializedType<T, 'Edm.String'>;
  /**
   * Sales Order.
   * Maximum length: 10.
   */
  declare salesOrder: DeserializedType<T, 'Edm.String'>;
  /**
   * Sales Order Item.
   * Maximum length: 6.
   */
  declare salesOrderItem: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Reconciliation Key.
   * Maximum length: 12.
   */
  declare caReconciliationKey: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Internal Posting Reason Code.
   * Maximum length: 1.
   */
  declare caInternalPostingReasonCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Negative Posting Control Code.
   * Maximum length: 1.
   */
  declare caNegativePostingControlCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Cagl Posting Currency.
   * Maximum length: 3.
   */
  declare caglPostingCurrency: DeserializedType<T, 'Edm.String'>;
  /**
   * Ledger Group.
   * Maximum length: 4.
   */
  declare ledgerGroup: DeserializedType<T, 'Edm.String'>;
  /**
   * Profitability Segment 2.
   * Maximum length: 10.
   */
  declare profitabilitySegment2: DeserializedType<T, 'Edm.String'>;
  /**
   * Profitability Segment Changes.
   * Maximum length: 4.
   */
  declare profitabilitySegmentChanges: DeserializedType<T, 'Edm.String'>;
  /**
   * Planning Level.
   * Maximum length: 2.
   */
  declare planningLevel: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Repetition Group.
   * Maximum length: 3.
   */
  declare caRepetitionGroup: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Transaction Key Account Detn.
   * Maximum length: 3.
   */
  declare caTransactionKeyAccountDetn: DeserializedType<T, 'Edm.String'>;
  /**
   * Condition Type.
   * Maximum length: 4.
   */
  declare conditionType: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Is Separate Line Item In Gl.
   */
  declare caIsSeparateLineItemInGl: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Base Unit.
   * Maximum length: 3.
   */
  declare baseUnit: DeserializedType<T, 'Edm.String'>;
  /**
   * Tax Code.
   * Maximum length: 2.
   */
  declare taxCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Supplementary Tax Code.
   * Maximum length: 2.
   */
  declare caSupplementaryTaxCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Withholding Tax Supplement.
   * Maximum length: 2.
   */
  declare caWithholdingTaxSupplement: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Other Tax Code.
   * Maximum length: 2.
   */
  declare caOtherTaxCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Grouping Code For Tax Items.
   * Maximum length: 6.
   */
  declare caGroupingCodeForTaxItems: DeserializedType<T, 'Edm.String'>;
  /**
   * Tax Jurisdiction.
   * Maximum length: 15.
   */
  declare taxJurisdiction: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Entered Tax Jurisdiction Code.
   * Maximum length: 15.
   */
  declare caEnteredTaxJurisdictionCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Tax Jurisdiction Level Counter.
   * Maximum length: 1.
   */
  declare caTaxJurisdictionLevelCounter: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Tax Exception Id.
   * Maximum length: 16.
   */
  declare caTaxExceptionId: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Tax Date.
   * @nullable
   */
  declare caTaxDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Tax Base Amount In Local Currency.
   */
  declare caTaxBaseAmountInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Base Amount.
   */
  declare caTaxBaseAmount: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Non Deductible Tx Amt In Doc Crcy.
   */
  declare caNonDeductibleTxAmtInDocCrcy: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Non Deductible Tx Amt In Locl Crcy.
   */
  declare caNonDeductibleTxAmtInLoclCrcy: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Contains Non Deductible Inpt Tax.
   * Maximum length: 1.
   */
  declare caContainsNonDeductibleInptTax: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Tax Rate.
   * Maximum length: 7.
   */
  declare caTaxRate: DeserializedType<T, 'Edm.String'>;
  /**
   * Gross Income Tax Activity Code.
   * Maximum length: 2.
   */
  declare grossIncomeTaxActivityCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Employment Tax Distribution Type.
   * Maximum length: 2.
   */
  declare employmentTaxDistributionType: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Tax Portion In Local Currency.
   */
  declare caTaxPortionInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Portion In Trans Currency.
   */
  declare caTaxPortionInTransCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Is Calculated Externally.
   */
  declare caTaxIsCalculatedExternally: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Altv Exchange Rate Set Code.
   * Maximum length: 1.
   */
  declare caAltvExchangeRateSetCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Is Cash Flow Item.
   */
  declare caIsCashFlowItem: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Cash Flow Account.
   * Maximum length: 10.
   */
  declare caCashFlowAccount: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Cash Flow Company Code.
   * Maximum length: 4.
   */
  declare caCashFlowCompanyCode: DeserializedType<T, 'Edm.String'>;
  /**
   * House Bank.
   * Maximum length: 5.
   */
  declare houseBank: DeserializedType<T, 'Edm.String'>;
  /**
   * House Bank Account.
   * Maximum length: 5.
   */
  declare houseBankAccount: DeserializedType<T, 'Edm.String'>;
  /**
   * Quantity Sign Code.
   * Maximum length: 1.
   */
  declare quantitySignCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Bank Statement Short Id.
   * Maximum length: 8.
   */
  declare bankStatementShortId: DeserializedType<T, 'Edm.String'>;
  /**
   * Bank Statement Item.
   * Maximum length: 5.
   */
  declare bankStatementItem: DeserializedType<T, 'Edm.String'>;
  /**
   * Cash Management Link Type.
   * Maximum length: 2.
   */
  declare cashManagementLinkType: DeserializedType<T, 'Edm.String'>;
  /**
   * Cash Management Link.
   * Maximum length: 32.
   */
  declare cashManagementLink: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Itm Is Created By Postg Interface.
   */
  declare caItmIsCreatedByPostgInterface: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Status Of Euro Conversion.
   * Maximum length: 1.
   */
  declare caStatusOfEuroConversion: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Profit Analysis Updt Is Direct.
   */
  declare caProfitAnalysisUpdtIsDirect: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Invcg Grouping Key.
   * Maximum length: 4.
   */
  declare caInvcgGroupingKey: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Ctrl Field For Acct Assgmt Distr.
   * Maximum length: 1.
   */
  declare caCtrlFieldForAcctAssgmtDistr: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Update Method For Funds Mgmt.
   * Maximum length: 2.
   */
  declare caUpdateMethodForFundsMgmt: DeserializedType<T, 'Edm.String'>;
  /**
   * Original Financial Mgmt Area.
   * Maximum length: 4.
   */
  declare originalFinancialMgmtArea: DeserializedType<T, 'Edm.String'>;
  /**
   * Origl Year For Fin Mgmt Acct Assgmt.
   * Maximum length: 4.
   */
  declare origlYearForFinMgmtAcctAssgmt: DeserializedType<T, 'Edm.String'>;
  /**
   * Earmarked Funds Document.
   * Maximum length: 10.
   */
  declare earmarkedFundsDocument: DeserializedType<T, 'Edm.String'>;
  /**
   * One-to-one navigation property to the {@link DocumentHeader} entity.
   */
  declare docHeader?: DocumentHeader<T> | null;

  constructor(_entityApi: GlItemApi<T>) {
    super(_entityApi);
  }
}

export interface GlItemType<T extends DeSerializers = DefaultDeSerializers> {
  caDocumentNumber: DeserializedType<T, 'Edm.String'>;
  caglItemNumber: DeserializedType<T, 'Edm.String'>;
  companyCode: DeserializedType<T, 'Edm.String'>;
  businessArea: DeserializedType<T, 'Edm.String'>;
  businessPlace: DeserializedType<T, 'Edm.String'>;
  segment: DeserializedType<T, 'Edm.String'>;
  profitCenter: DeserializedType<T, 'Edm.String'>;
  partnerCompany: DeserializedType<T, 'Edm.String'>;
  glAccount: DeserializedType<T, 'Edm.String'>;
  valueDate?: DeserializedType<T, 'Edm.Date'> | null;
  caExchangeRate: DeserializedType<T, 'Edm.Decimal'>;
  exchRateIsIndirectQuotation: DeserializedType<T, 'Edm.Boolean'>;
  transactionCurrency: DeserializedType<T, 'Edm.String'>;
  currency: DeserializedType<T, 'Edm.String'>;
  caAmountInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caAmountInTransactionCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caAmountInSecondCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caAmountInThirdCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caAccountAssignmentCategory: DeserializedType<T, 'Edm.String'>;
  caAccountAssignment: DeserializedType<T, 'Edm.String'>;
  costCenter: DeserializedType<T, 'Edm.String'>;
  salesOrder: DeserializedType<T, 'Edm.String'>;
  salesOrderItem: DeserializedType<T, 'Edm.String'>;
  caReconciliationKey: DeserializedType<T, 'Edm.String'>;
  caInternalPostingReasonCode: DeserializedType<T, 'Edm.String'>;
  caNegativePostingControlCode: DeserializedType<T, 'Edm.String'>;
  caglPostingCurrency: DeserializedType<T, 'Edm.String'>;
  ledgerGroup: DeserializedType<T, 'Edm.String'>;
  profitabilitySegment2: DeserializedType<T, 'Edm.String'>;
  profitabilitySegmentChanges: DeserializedType<T, 'Edm.String'>;
  planningLevel: DeserializedType<T, 'Edm.String'>;
  caRepetitionGroup: DeserializedType<T, 'Edm.String'>;
  caTransactionKeyAccountDetn: DeserializedType<T, 'Edm.String'>;
  conditionType: DeserializedType<T, 'Edm.String'>;
  caIsSeparateLineItemInGl: DeserializedType<T, 'Edm.Boolean'>;
  baseUnit: DeserializedType<T, 'Edm.String'>;
  taxCode: DeserializedType<T, 'Edm.String'>;
  caSupplementaryTaxCode: DeserializedType<T, 'Edm.String'>;
  caWithholdingTaxSupplement: DeserializedType<T, 'Edm.String'>;
  caOtherTaxCode: DeserializedType<T, 'Edm.String'>;
  caGroupingCodeForTaxItems: DeserializedType<T, 'Edm.String'>;
  taxJurisdiction: DeserializedType<T, 'Edm.String'>;
  caEnteredTaxJurisdictionCode: DeserializedType<T, 'Edm.String'>;
  caTaxJurisdictionLevelCounter: DeserializedType<T, 'Edm.String'>;
  caTaxExceptionId: DeserializedType<T, 'Edm.String'>;
  caTaxDate?: DeserializedType<T, 'Edm.Date'> | null;
  caTaxBaseAmountInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caTaxBaseAmount: DeserializedType<T, 'Edm.Decimal'>;
  caNonDeductibleTxAmtInDocCrcy: DeserializedType<T, 'Edm.Decimal'>;
  caNonDeductibleTxAmtInLoclCrcy: DeserializedType<T, 'Edm.Decimal'>;
  caContainsNonDeductibleInptTax: DeserializedType<T, 'Edm.String'>;
  caTaxRate: DeserializedType<T, 'Edm.String'>;
  grossIncomeTaxActivityCode: DeserializedType<T, 'Edm.String'>;
  employmentTaxDistributionType: DeserializedType<T, 'Edm.String'>;
  caTaxPortionInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caTaxPortionInTransCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caTaxIsCalculatedExternally: DeserializedType<T, 'Edm.Boolean'>;
  caAltvExchangeRateSetCode: DeserializedType<T, 'Edm.String'>;
  caIsCashFlowItem: DeserializedType<T, 'Edm.Boolean'>;
  caCashFlowAccount: DeserializedType<T, 'Edm.String'>;
  caCashFlowCompanyCode: DeserializedType<T, 'Edm.String'>;
  houseBank: DeserializedType<T, 'Edm.String'>;
  houseBankAccount: DeserializedType<T, 'Edm.String'>;
  quantitySignCode: DeserializedType<T, 'Edm.String'>;
  bankStatementShortId: DeserializedType<T, 'Edm.String'>;
  bankStatementItem: DeserializedType<T, 'Edm.String'>;
  cashManagementLinkType: DeserializedType<T, 'Edm.String'>;
  cashManagementLink: DeserializedType<T, 'Edm.String'>;
  caItmIsCreatedByPostgInterface: DeserializedType<T, 'Edm.Boolean'>;
  caStatusOfEuroConversion: DeserializedType<T, 'Edm.String'>;
  caProfitAnalysisUpdtIsDirect: DeserializedType<T, 'Edm.Boolean'>;
  caInvcgGroupingKey: DeserializedType<T, 'Edm.String'>;
  caCtrlFieldForAcctAssgmtDistr: DeserializedType<T, 'Edm.String'>;
  caUpdateMethodForFundsMgmt: DeserializedType<T, 'Edm.String'>;
  originalFinancialMgmtArea: DeserializedType<T, 'Edm.String'>;
  origlYearForFinMgmtAcctAssgmt: DeserializedType<T, 'Edm.String'>;
  earmarkedFundsDocument: DeserializedType<T, 'Edm.String'>;
  docHeader?: DocumentHeaderType<T> | null;
}
