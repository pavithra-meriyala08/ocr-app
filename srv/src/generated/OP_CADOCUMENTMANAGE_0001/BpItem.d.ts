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
import type { BpItemApi } from './BpItemApi';
import { BpItemBusLock, BpItemBusLockType } from './BpItemBusLock';
import { DocumentHeader, DocumentHeaderType } from './DocumentHeader';
/**
 * This class represents the entity "BPItem" of service "com.sap.gateway.srvd_a2x.api_cadocumentmanage.v0001".
 */
export declare class BpItem<T extends DeSerializers = DefaultDeSerializers>
  extends Entity
  implements BpItemType<T>
{
  /**
   * Technical entity name for BpItem.
   */
  static _entityName: string;
  /**
   * Default url path for the according service.
   */
  static _defaultBasePath: string;
  /**
   * All key fields of the BpItem entity.
   */
  static _keys: string[];
  /**
   * Ca Document Number.
   * Maximum length: 12.
   */
  caDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Repetition Item Number.
   * Maximum length: 3.
   */
  caRepetitionItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Cabp Item Number.
   * Maximum length: 4.
   */
  cabpItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Sub Item Number.
   * Maximum length: 3.
   */
  caSubItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Company Code.
   * Maximum length: 4.
   */
  companyCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Business Area.
   * Maximum length: 4.
   */
  businessArea: DeserializedType<T, 'Edm.String'>;
  /**
   * Business Place.
   * Maximum length: 4.
   */
  businessPlace: DeserializedType<T, 'Edm.String'>;
  /**
   * Segment.
   * Maximum length: 10.
   */
  segment: DeserializedType<T, 'Edm.String'>;
  /**
   * Profit Center.
   * Maximum length: 10.
   */
  profitCenter: DeserializedType<T, 'Edm.String'>;
  /**
   * Division.
   * Maximum length: 2.
   */
  division: DeserializedType<T, 'Edm.String'>;
  /**
   * Personnel Number.
   * Maximum length: 8.
   */
  personnelNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Partner Company.
   * Maximum length: 6.
   */
  partnerCompany: DeserializedType<T, 'Edm.String'>;
  /**
   * Business Partner.
   * Maximum length: 10.
   */
  businessPartner: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Contract.
   * Maximum length: 20.
   */
  caContract: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Provider Contract Item Number.
   * Maximum length: 6.
   */
  caProviderContractItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Additional Contract.
   * Maximum length: 20.
   */
  caAdditionalContract: DeserializedType<T, 'Edm.String'>;
  /**
   * Contract Account.
   * Maximum length: 12.
   */
  contractAccount: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Sub Application.
   * Maximum length: 1.
   */
  caSubApplication: DeserializedType<T, 'Edm.String'>;
  /**
   * Altv Contract Acct For Collv Bills.
   * Maximum length: 12.
   */
  altvContractAcctForCollvBills: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Reconciliation Account.
   * Maximum length: 10.
   */
  caReconciliationAccount: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Application Area.
   * Maximum length: 1.
   */
  caApplicationArea: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Main Transaction.
   * Maximum length: 4.
   */
  caMainTransaction: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Sub Transaction.
   * Maximum length: 4.
   */
  caSubTransaction: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Account Determination Code.
   * Maximum length: 2.
   */
  caAccountDeterminationCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Doubtful Or Value Adjmt Code.
   * Maximum length: 3.
   */
  caDoubtfulOrValueAdjmtCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Account Assignment Category.
   * Maximum length: 2.
   */
  caAccountAssignmentCategory: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Account Assignment.
   * Maximum length: 50.
   */
  caAccountAssignment: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Type.
   * Maximum length: 2.
   */
  caDocumentType: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Is Down Payment Request.
   */
  caIsDownPaymentRequest: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Item Is Only For Settlement.
   * Maximum length: 1.
   */
  caItemIsOnlyForSettlement: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Statistical Item Code.
   * Maximum length: 1.
   */
  caStatisticalItemCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Cabp Item Text.
   * Maximum length: 50.
   */
  cabpItemText: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Number Of Repetition Items.
   * Maximum length: 3.
   */
  caNumberOfRepetitionItems: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Repetition Group.
   * Maximum length: 3.
   */
  caRepetitionGroup: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Start Date Of Billing Period.
   * @nullable
   */
  caStartDateOfBillingPeriod?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca End Date Of Billing Period.
   * @nullable
   */
  caEndDateOfBillingPeriod?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Grouping Code For Bp Items.
   * Maximum length: 3.
   */
  caGroupingCodeForBpItems: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Period Code.
   * Maximum length: 4.
   */
  caPeriodCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Change Is Forbidden.
   */
  caChangeIsForbidden: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Interest Code.
   * Maximum length: 2.
   */
  caInterestCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Rounding Item Code.
   * Maximum length: 1.
   */
  caRoundingItemCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Receiving Country.
   * Maximum length: 3.
   */
  caReceivingCountry: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Internal Posting Reason Code.
   * Maximum length: 1.
   */
  caInternalPostingReasonCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Workflow Check Reason.
   * Maximum length: 2.
   */
  caWorkflowCheckReason: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Workflow Check Process.
   * Maximum length: 1.
   */
  caWorkflowCheckProcess: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Negative Posting Control Code.
   * Maximum length: 1.
   */
  caNegativePostingControlCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Partner Settlement Status.
   * Maximum length: 1.
   */
  caPartnerSettlementStatus: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Is Part Of Joint Liability.
   * Maximum length: 1.
   */
  caIsPartOfJointLiability: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Origin Code.
   * Maximum length: 2.
   */
  caDocumentOriginCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Substitute Document Number.
   * Maximum length: 12.
   */
  caSubstituteDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Substitute Document Category.
   * Maximum length: 1.
   */
  caSubstituteDocumentCategory: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Statistical Code Of Origin Item.
   * Maximum length: 1.
   */
  caStatisticalCodeOfOriginItem: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Number Of Origin Item.
   * Maximum length: 12.
   */
  caDocumentNumberOfOriginItem: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Reference Document.
   * Maximum length: 16.
   */
  caReferenceDocument: DeserializedType<T, 'Edm.String'>;
  /**
   * Document Date.
   * @nullable
   */
  documentDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Posting Date.
   * @nullable
   */
  caPostingDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Net Due Date.
   * @nullable
   */
  caNetDueDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Deferral Date.
   * @nullable
   */
  caDeferralDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Transaction Currency.
   * Maximum length: 3.
   */
  transactionCurrency: DeserializedType<T, 'Edm.String'>;
  /**
   * Company Code Currency.
   * Maximum length: 3.
   */
  companyCodeCurrency: DeserializedType<T, 'Edm.String'>;
  /**
   * Additional Currency 1.
   * Maximum length: 3.
   */
  additionalCurrency1: DeserializedType<T, 'Edm.String'>;
  /**
   * Additional Currency 2.
   * Maximum length: 3.
   */
  additionalCurrency2: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Exchange Rate.
   */
  caExchangeRate: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Exch Rate Is Indirect Quotation.
   */
  exchRateIsIndirectQuotation: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Amount In Local Currency.
   */
  caAmountInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Amount In Transaction Currency.
   */
  caAmountInTransactionCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Amount In Second Currency.
   */
  caAmountInSecondCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Amount In Third Currency.
   */
  caAmountInThirdCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Cash Discount Due Date.
   * @nullable
   */
  caCashDiscountDueDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Cash Discount Rate.
   */
  caCashDiscountRate: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Eligible Amount For Csh Discount.
   */
  caEligibleAmountForCshDiscount: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Cash Disc Amount In Clearing Crcy.
   */
  caCashDiscAmountInClearingCrcy: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Tax Code.
   * Maximum length: 2.
   */
  taxCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Supplementary Tax Code.
   * Maximum length: 2.
   */
  caSupplementaryTaxCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Tax Amount In Local Currency.
   */
  caTaxAmountInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Amount In Trans Currency.
   */
  caTaxAmountInTransCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Amount In Second Currency.
   */
  caTaxAmountInSecondCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Amount In Third Currency.
   */
  caTaxAmountInThirdCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Down Payment Tax Account.
   * Maximum length: 10.
   */
  caDownPaymentTaxAccount: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Down Payment Offset Tax Account.
   * Maximum length: 10.
   */
  caDownPaymentOffsetTaxAccount: DeserializedType<T, 'Edm.String'>;
  /**
   * Tax Jurisdiction.
   * Maximum length: 15.
   */
  taxJurisdiction: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Tax Date.
   * @nullable
   */
  caTaxDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Withholding Tax Code.
   * Maximum length: 2.
   */
  withholdingTaxCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Withholding Tax Supplement.
   * Maximum length: 2.
   */
  caWithholdingTaxSupplement: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Withholding Tax Category.
   * Maximum length: 1.
   */
  caWithholdingTaxCategory: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Base Amount For Withholding Tax.
   */
  caBaseAmountForWithholdingTax: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Withholding Tax Amount.
   */
  caWithholdingTaxAmount: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Withholding Tax Percentage.
   * Maximum length: 7.
   */
  caWithholdingTaxPercentage: DeserializedType<T, 'Edm.String'>;
  /**
   * Withholding Tax Certificate.
   * Maximum length: 10.
   */
  withholdingTaxCertificate: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Other Tax Code.
   * Maximum length: 2.
   */
  caOtherTaxCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Grouping Code For Tax Items.
   * Maximum length: 6.
   */
  caGroupingCodeForTaxItems: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Tax Portion In Local Currency.
   */
  caTaxPortionInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Portion In Trans Currency.
   */
  caTaxPortionInTransCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Is Calculated Externally.
   */
  caTaxIsCalculatedExternally: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Payment Method.
   * Maximum length: 1.
   */
  caPaymentMethod: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Payment Company Code.
   * Maximum length: 4.
   */
  caPaymentCompanyCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Grouping For Payment.
   * Maximum length: 10.
   */
  caGroupingForPayment: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Payment Specification Category.
   * Maximum length: 1.
   */
  caPaymentSpecificationCategory: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Clearing Status.
   * Maximum length: 1.
   */
  caClearingStatus: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Clearing Date.
   * @nullable
   */
  caClearingDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Clearing Document Number.
   * Maximum length: 12.
   */
  caClearingDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Posting Date Of Clearing Doc.
   * @nullable
   */
  caPostingDateOfClearingDoc?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Clearing Reason.
   * Maximum length: 2.
   */
  caClearingReason: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Clearing Currency.
   * Maximum length: 3.
   */
  caClearingCurrency: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Clearing Amount In Clearing Crcy.
   */
  caClearingAmountInClearingCrcy: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Amount In Clearing Crcy.
   */
  caTaxAmountInClearingCrcy: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Value Date For Clearing.
   * @nullable
   */
  caValueDateForClearing?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Clearing Restriction Code.
   * Maximum length: 1.
   */
  caClearingRestrictionCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Clearing Posting Is Reset.
   */
  caClearingPostingIsReset: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Item Is Withdrawn.
   */
  caItemIsWithdrawn: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Item Is Excluded From Dunning.
   */
  caItemIsExcludedFromDunning: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Dunning Procedure.
   * Maximum length: 2.
   */
  caDunningProcedure: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Grpg Code For Transf To Coll Agcy.
   * Maximum length: 3.
   */
  caGrpgCodeForTransfToCollAgcy: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Is Included In Collection Case.
   */
  caIsIncludedInCollectionCase: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Cash Planning Group.
   * Maximum length: 10.
   */
  cashPlanningGroup: DeserializedType<T, 'Edm.String'>;
  /**
   * Planning Level.
   * Maximum length: 2.
   */
  planningLevel: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Additional Days For Cash Mgmt.
   * Maximum length: 2.
   */
  caAdditionalDaysForCashMgmt: DeserializedType<T, 'Edm.String'>;
  /**
   * Planned Amt In Transaction Crcy.
   */
  plannedAmtInTransactionCrcy: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Altv Bp For Payment.
   * Maximum length: 10.
   */
  caAltvBpForPayment: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Bank Of Altv Bp For Payment.
   * Maximum length: 4.
   */
  caBankOfAltvBpForPayment: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Address Of Altv Bp For Payment.
   * Maximum length: 10.
   */
  caAddressOfAltvBpForPayment: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Card Of Altv Bp For Payment.
   * Maximum length: 6.
   */
  caCardOfAltvBpForPayment: DeserializedType<T, 'Edm.String'>;
  /**
   * Cagl Posting Currency.
   * Maximum length: 3.
   */
  caglPostingCurrency: DeserializedType<T, 'Edm.String'>;
  /**
   * Cagl Posting Amount.
   */
  caglPostingAmount: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Cagl Posting Tax Amount.
   */
  caglPostingTaxAmount: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Is Separate Line Item In Gl.
   */
  caIsSeparateLineItemInGl: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Is Cash Flow Item.
   */
  caIsCashFlowItem: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Cash Flow Account.
   * Maximum length: 10.
   */
  caCashFlowAccount: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Cash Flow Company Code.
   * Maximum length: 4.
   */
  caCashFlowCompanyCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Payment Pre Notification Code.
   * Maximum length: 1.
   */
  caPaymentPreNotificationCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Casepa Pre Notification Number.
   * Maximum length: 16.
   */
  casepaPreNotificationNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Casepa Pre Notif Origin Code.
   * Maximum length: 2.
   */
  casepaPreNotifOriginCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Casepa Pre Notif Execution Date.
   * @nullable
   */
  casepaPreNotifExecutionDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Casepa Pre Notification Rqmt Code.
   * Maximum length: 1.
   */
  casepaPreNotificationRqmtCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Revenue Distr Final Recipient.
   * Maximum length: 12.
   */
  caRevenueDistrFinalRecipient: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Revenue Distr Current Status.
   * Maximum length: 1.
   */
  caRevenueDistrCurrentStatus: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Revenue Distr Last Status.
   * Maximum length: 1.
   */
  caRevenueDistrLastStatus: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Current Factoring Status Of Rbl.
   * Maximum length: 1.
   */
  caCurrentFactoringStatusOfRbl: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Factoring Check Sts For Clrg Info.
   * Maximum length: 1.
   */
  caFactoringCheckStsForClrgInfo: DeserializedType<T, 'Edm.String'>;
  /**
   * Sepa Mandate Ca Internal Id.
   * Maximum length: 6.
   */
  sepaMandateCaInternalId: DeserializedType<T, 'Edm.String'>;
  /**
   * Sap Messages.
   */
  sapMessages: Sap_Message<T>[];
  /**
   * One-to-many navigation property to the {@link BpItemBusLock} entity.
   */
  bpItemBusLock: BpItemBusLock<T>[];
  /**
   * One-to-one navigation property to the {@link DocumentHeader} entity.
   */
  docHeader?: DocumentHeader<T> | null;
  constructor(_entityApi: BpItemApi<T>);
}
export interface BpItemType<T extends DeSerializers = DefaultDeSerializers> {
  caDocumentNumber: DeserializedType<T, 'Edm.String'>;
  caRepetitionItemNumber: DeserializedType<T, 'Edm.String'>;
  cabpItemNumber: DeserializedType<T, 'Edm.String'>;
  caSubItemNumber: DeserializedType<T, 'Edm.String'>;
  companyCode: DeserializedType<T, 'Edm.String'>;
  businessArea: DeserializedType<T, 'Edm.String'>;
  businessPlace: DeserializedType<T, 'Edm.String'>;
  segment: DeserializedType<T, 'Edm.String'>;
  profitCenter: DeserializedType<T, 'Edm.String'>;
  division: DeserializedType<T, 'Edm.String'>;
  personnelNumber: DeserializedType<T, 'Edm.String'>;
  partnerCompany: DeserializedType<T, 'Edm.String'>;
  businessPartner: DeserializedType<T, 'Edm.String'>;
  caContract: DeserializedType<T, 'Edm.String'>;
  caProviderContractItemNumber: DeserializedType<T, 'Edm.String'>;
  caAdditionalContract: DeserializedType<T, 'Edm.String'>;
  contractAccount: DeserializedType<T, 'Edm.String'>;
  caSubApplication: DeserializedType<T, 'Edm.String'>;
  altvContractAcctForCollvBills: DeserializedType<T, 'Edm.String'>;
  caReconciliationAccount: DeserializedType<T, 'Edm.String'>;
  caApplicationArea: DeserializedType<T, 'Edm.String'>;
  caMainTransaction: DeserializedType<T, 'Edm.String'>;
  caSubTransaction: DeserializedType<T, 'Edm.String'>;
  caAccountDeterminationCode: DeserializedType<T, 'Edm.String'>;
  caDoubtfulOrValueAdjmtCode: DeserializedType<T, 'Edm.String'>;
  caAccountAssignmentCategory: DeserializedType<T, 'Edm.String'>;
  caAccountAssignment: DeserializedType<T, 'Edm.String'>;
  caDocumentType: DeserializedType<T, 'Edm.String'>;
  caIsDownPaymentRequest: DeserializedType<T, 'Edm.Boolean'>;
  caItemIsOnlyForSettlement: DeserializedType<T, 'Edm.String'>;
  caStatisticalItemCode: DeserializedType<T, 'Edm.String'>;
  cabpItemText: DeserializedType<T, 'Edm.String'>;
  caNumberOfRepetitionItems: DeserializedType<T, 'Edm.String'>;
  caRepetitionGroup: DeserializedType<T, 'Edm.String'>;
  caStartDateOfBillingPeriod?: DeserializedType<T, 'Edm.Date'> | null;
  caEndDateOfBillingPeriod?: DeserializedType<T, 'Edm.Date'> | null;
  caGroupingCodeForBpItems: DeserializedType<T, 'Edm.String'>;
  caPeriodCode: DeserializedType<T, 'Edm.String'>;
  caChangeIsForbidden: DeserializedType<T, 'Edm.Boolean'>;
  caInterestCode: DeserializedType<T, 'Edm.String'>;
  caRoundingItemCode: DeserializedType<T, 'Edm.String'>;
  caReceivingCountry: DeserializedType<T, 'Edm.String'>;
  caInternalPostingReasonCode: DeserializedType<T, 'Edm.String'>;
  caWorkflowCheckReason: DeserializedType<T, 'Edm.String'>;
  caWorkflowCheckProcess: DeserializedType<T, 'Edm.String'>;
  caNegativePostingControlCode: DeserializedType<T, 'Edm.String'>;
  caPartnerSettlementStatus: DeserializedType<T, 'Edm.String'>;
  caIsPartOfJointLiability: DeserializedType<T, 'Edm.String'>;
  caDocumentOriginCode: DeserializedType<T, 'Edm.String'>;
  caSubstituteDocumentNumber: DeserializedType<T, 'Edm.String'>;
  caSubstituteDocumentCategory: DeserializedType<T, 'Edm.String'>;
  caStatisticalCodeOfOriginItem: DeserializedType<T, 'Edm.String'>;
  caDocumentNumberOfOriginItem: DeserializedType<T, 'Edm.String'>;
  caReferenceDocument: DeserializedType<T, 'Edm.String'>;
  documentDate?: DeserializedType<T, 'Edm.Date'> | null;
  caPostingDate?: DeserializedType<T, 'Edm.Date'> | null;
  caNetDueDate?: DeserializedType<T, 'Edm.Date'> | null;
  caDeferralDate?: DeserializedType<T, 'Edm.Date'> | null;
  transactionCurrency: DeserializedType<T, 'Edm.String'>;
  companyCodeCurrency: DeserializedType<T, 'Edm.String'>;
  additionalCurrency1: DeserializedType<T, 'Edm.String'>;
  additionalCurrency2: DeserializedType<T, 'Edm.String'>;
  caExchangeRate: DeserializedType<T, 'Edm.Decimal'>;
  exchRateIsIndirectQuotation: DeserializedType<T, 'Edm.Boolean'>;
  caAmountInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caAmountInTransactionCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caAmountInSecondCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caAmountInThirdCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caCashDiscountDueDate?: DeserializedType<T, 'Edm.Date'> | null;
  caCashDiscountRate: DeserializedType<T, 'Edm.Decimal'>;
  caEligibleAmountForCshDiscount: DeserializedType<T, 'Edm.Decimal'>;
  caCashDiscAmountInClearingCrcy: DeserializedType<T, 'Edm.Decimal'>;
  taxCode: DeserializedType<T, 'Edm.String'>;
  caSupplementaryTaxCode: DeserializedType<T, 'Edm.String'>;
  caTaxAmountInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caTaxAmountInTransCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caTaxAmountInSecondCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caTaxAmountInThirdCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caDownPaymentTaxAccount: DeserializedType<T, 'Edm.String'>;
  caDownPaymentOffsetTaxAccount: DeserializedType<T, 'Edm.String'>;
  taxJurisdiction: DeserializedType<T, 'Edm.String'>;
  caTaxDate?: DeserializedType<T, 'Edm.Date'> | null;
  withholdingTaxCode: DeserializedType<T, 'Edm.String'>;
  caWithholdingTaxSupplement: DeserializedType<T, 'Edm.String'>;
  caWithholdingTaxCategory: DeserializedType<T, 'Edm.String'>;
  caBaseAmountForWithholdingTax: DeserializedType<T, 'Edm.Decimal'>;
  caWithholdingTaxAmount: DeserializedType<T, 'Edm.Decimal'>;
  caWithholdingTaxPercentage: DeserializedType<T, 'Edm.String'>;
  withholdingTaxCertificate: DeserializedType<T, 'Edm.String'>;
  caOtherTaxCode: DeserializedType<T, 'Edm.String'>;
  caGroupingCodeForTaxItems: DeserializedType<T, 'Edm.String'>;
  caTaxPortionInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caTaxPortionInTransCurrency: DeserializedType<T, 'Edm.Decimal'>;
  caTaxIsCalculatedExternally: DeserializedType<T, 'Edm.Boolean'>;
  caPaymentMethod: DeserializedType<T, 'Edm.String'>;
  caPaymentCompanyCode: DeserializedType<T, 'Edm.String'>;
  caGroupingForPayment: DeserializedType<T, 'Edm.String'>;
  caPaymentSpecificationCategory: DeserializedType<T, 'Edm.String'>;
  caClearingStatus: DeserializedType<T, 'Edm.String'>;
  caClearingDate?: DeserializedType<T, 'Edm.Date'> | null;
  caClearingDocumentNumber: DeserializedType<T, 'Edm.String'>;
  caPostingDateOfClearingDoc?: DeserializedType<T, 'Edm.Date'> | null;
  caClearingReason: DeserializedType<T, 'Edm.String'>;
  caClearingCurrency: DeserializedType<T, 'Edm.String'>;
  caClearingAmountInClearingCrcy: DeserializedType<T, 'Edm.Decimal'>;
  caTaxAmountInClearingCrcy: DeserializedType<T, 'Edm.Decimal'>;
  caValueDateForClearing?: DeserializedType<T, 'Edm.Date'> | null;
  caClearingRestrictionCode: DeserializedType<T, 'Edm.String'>;
  caClearingPostingIsReset: DeserializedType<T, 'Edm.Boolean'>;
  caItemIsWithdrawn: DeserializedType<T, 'Edm.Boolean'>;
  caItemIsExcludedFromDunning: DeserializedType<T, 'Edm.Boolean'>;
  caDunningProcedure: DeserializedType<T, 'Edm.String'>;
  caGrpgCodeForTransfToCollAgcy: DeserializedType<T, 'Edm.String'>;
  caIsIncludedInCollectionCase: DeserializedType<T, 'Edm.Boolean'>;
  cashPlanningGroup: DeserializedType<T, 'Edm.String'>;
  planningLevel: DeserializedType<T, 'Edm.String'>;
  caAdditionalDaysForCashMgmt: DeserializedType<T, 'Edm.String'>;
  plannedAmtInTransactionCrcy: DeserializedType<T, 'Edm.Decimal'>;
  caAltvBpForPayment: DeserializedType<T, 'Edm.String'>;
  caBankOfAltvBpForPayment: DeserializedType<T, 'Edm.String'>;
  caAddressOfAltvBpForPayment: DeserializedType<T, 'Edm.String'>;
  caCardOfAltvBpForPayment: DeserializedType<T, 'Edm.String'>;
  caglPostingCurrency: DeserializedType<T, 'Edm.String'>;
  caglPostingAmount: DeserializedType<T, 'Edm.Decimal'>;
  caglPostingTaxAmount: DeserializedType<T, 'Edm.Decimal'>;
  caIsSeparateLineItemInGl: DeserializedType<T, 'Edm.Boolean'>;
  caIsCashFlowItem: DeserializedType<T, 'Edm.Boolean'>;
  caCashFlowAccount: DeserializedType<T, 'Edm.String'>;
  caCashFlowCompanyCode: DeserializedType<T, 'Edm.String'>;
  caPaymentPreNotificationCode: DeserializedType<T, 'Edm.String'>;
  casepaPreNotificationNumber: DeserializedType<T, 'Edm.String'>;
  casepaPreNotifOriginCode: DeserializedType<T, 'Edm.String'>;
  casepaPreNotifExecutionDate?: DeserializedType<T, 'Edm.Date'> | null;
  casepaPreNotificationRqmtCode: DeserializedType<T, 'Edm.String'>;
  caRevenueDistrFinalRecipient: DeserializedType<T, 'Edm.String'>;
  caRevenueDistrCurrentStatus: DeserializedType<T, 'Edm.String'>;
  caRevenueDistrLastStatus: DeserializedType<T, 'Edm.String'>;
  caCurrentFactoringStatusOfRbl: DeserializedType<T, 'Edm.String'>;
  caFactoringCheckStsForClrgInfo: DeserializedType<T, 'Edm.String'>;
  sepaMandateCaInternalId: DeserializedType<T, 'Edm.String'>;
  sapMessages: Sap_Message<T>[];
  bpItemBusLock: BpItemBusLockType<T>[];
  docHeader?: DocumentHeaderType<T> | null;
}
