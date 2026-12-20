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
export class BpItem<T extends DeSerializers = DefaultDeSerializers>
  extends Entity
  implements BpItemType<T>
{
  /**
   * Technical entity name for BpItem.
   */
  static override _entityName = 'BPItem';
  /**
   * Default url path for the according service.
   */
  static override _defaultBasePath = '/';
  /**
   * All key fields of the BpItem entity.
   */
  static _keys = [
    'CADocumentNumber',
    'CARepetitionItemNumber',
    'CABPItemNumber',
    'CASubItemNumber'
  ];
  /**
   * Ca Document Number.
   * Maximum length: 12.
   */
  declare caDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Repetition Item Number.
   * Maximum length: 3.
   */
  declare caRepetitionItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Cabp Item Number.
   * Maximum length: 4.
   */
  declare cabpItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Sub Item Number.
   * Maximum length: 3.
   */
  declare caSubItemNumber: DeserializedType<T, 'Edm.String'>;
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
   * Division.
   * Maximum length: 2.
   */
  declare division: DeserializedType<T, 'Edm.String'>;
  /**
   * Personnel Number.
   * Maximum length: 8.
   */
  declare personnelNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Partner Company.
   * Maximum length: 6.
   */
  declare partnerCompany: DeserializedType<T, 'Edm.String'>;
  /**
   * Business Partner.
   * Maximum length: 10.
   */
  declare businessPartner: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Contract.
   * Maximum length: 20.
   */
  declare caContract: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Provider Contract Item Number.
   * Maximum length: 6.
   */
  declare caProviderContractItemNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Additional Contract.
   * Maximum length: 20.
   */
  declare caAdditionalContract: DeserializedType<T, 'Edm.String'>;
  /**
   * Contract Account.
   * Maximum length: 12.
   */
  declare contractAccount: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Sub Application.
   * Maximum length: 1.
   */
  declare caSubApplication: DeserializedType<T, 'Edm.String'>;
  /**
   * Altv Contract Acct For Collv Bills.
   * Maximum length: 12.
   */
  declare altvContractAcctForCollvBills: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Reconciliation Account.
   * Maximum length: 10.
   */
  declare caReconciliationAccount: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Application Area.
   * Maximum length: 1.
   */
  declare caApplicationArea: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Main Transaction.
   * Maximum length: 4.
   */
  declare caMainTransaction: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Sub Transaction.
   * Maximum length: 4.
   */
  declare caSubTransaction: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Account Determination Code.
   * Maximum length: 2.
   */
  declare caAccountDeterminationCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Doubtful Or Value Adjmt Code.
   * Maximum length: 3.
   */
  declare caDoubtfulOrValueAdjmtCode: DeserializedType<T, 'Edm.String'>;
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
   * Ca Document Type.
   * Maximum length: 2.
   */
  declare caDocumentType: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Is Down Payment Request.
   */
  declare caIsDownPaymentRequest: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Item Is Only For Settlement.
   * Maximum length: 1.
   */
  declare caItemIsOnlyForSettlement: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Statistical Item Code.
   * Maximum length: 1.
   */
  declare caStatisticalItemCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Cabp Item Text.
   * Maximum length: 50.
   */
  declare cabpItemText: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Number Of Repetition Items.
   * Maximum length: 3.
   */
  declare caNumberOfRepetitionItems: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Repetition Group.
   * Maximum length: 3.
   */
  declare caRepetitionGroup: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Start Date Of Billing Period.
   * @nullable
   */
  declare caStartDateOfBillingPeriod?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca End Date Of Billing Period.
   * @nullable
   */
  declare caEndDateOfBillingPeriod?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Grouping Code For Bp Items.
   * Maximum length: 3.
   */
  declare caGroupingCodeForBpItems: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Period Code.
   * Maximum length: 4.
   */
  declare caPeriodCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Change Is Forbidden.
   */
  declare caChangeIsForbidden: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Interest Code.
   * Maximum length: 2.
   */
  declare caInterestCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Rounding Item Code.
   * Maximum length: 1.
   */
  declare caRoundingItemCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Receiving Country.
   * Maximum length: 3.
   */
  declare caReceivingCountry: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Internal Posting Reason Code.
   * Maximum length: 1.
   */
  declare caInternalPostingReasonCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Workflow Check Reason.
   * Maximum length: 2.
   */
  declare caWorkflowCheckReason: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Workflow Check Process.
   * Maximum length: 1.
   */
  declare caWorkflowCheckProcess: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Negative Posting Control Code.
   * Maximum length: 1.
   */
  declare caNegativePostingControlCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Partner Settlement Status.
   * Maximum length: 1.
   */
  declare caPartnerSettlementStatus: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Is Part Of Joint Liability.
   * Maximum length: 1.
   */
  declare caIsPartOfJointLiability: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Origin Code.
   * Maximum length: 2.
   */
  declare caDocumentOriginCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Substitute Document Number.
   * Maximum length: 12.
   */
  declare caSubstituteDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Substitute Document Category.
   * Maximum length: 1.
   */
  declare caSubstituteDocumentCategory: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Statistical Code Of Origin Item.
   * Maximum length: 1.
   */
  declare caStatisticalCodeOfOriginItem: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Number Of Origin Item.
   * Maximum length: 12.
   */
  declare caDocumentNumberOfOriginItem: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Reference Document.
   * Maximum length: 16.
   */
  declare caReferenceDocument: DeserializedType<T, 'Edm.String'>;
  /**
   * Document Date.
   * @nullable
   */
  declare documentDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Posting Date.
   * @nullable
   */
  declare caPostingDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Net Due Date.
   * @nullable
   */
  declare caNetDueDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Deferral Date.
   * @nullable
   */
  declare caDeferralDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Transaction Currency.
   * Maximum length: 3.
   */
  declare transactionCurrency: DeserializedType<T, 'Edm.String'>;
  /**
   * Company Code Currency.
   * Maximum length: 3.
   */
  declare companyCodeCurrency: DeserializedType<T, 'Edm.String'>;
  /**
   * Additional Currency 1.
   * Maximum length: 3.
   */
  declare additionalCurrency1: DeserializedType<T, 'Edm.String'>;
  /**
   * Additional Currency 2.
   * Maximum length: 3.
   */
  declare additionalCurrency2: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Exchange Rate.
   */
  declare caExchangeRate: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Exch Rate Is Indirect Quotation.
   */
  declare exchRateIsIndirectQuotation: DeserializedType<T, 'Edm.Boolean'>;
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
   * Ca Cash Discount Due Date.
   * @nullable
   */
  declare caCashDiscountDueDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Cash Discount Rate.
   */
  declare caCashDiscountRate: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Eligible Amount For Csh Discount.
   */
  declare caEligibleAmountForCshDiscount: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Cash Disc Amount In Clearing Crcy.
   */
  declare caCashDiscAmountInClearingCrcy: DeserializedType<T, 'Edm.Decimal'>;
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
   * Ca Tax Amount In Local Currency.
   */
  declare caTaxAmountInLocalCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Amount In Trans Currency.
   */
  declare caTaxAmountInTransCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Amount In Second Currency.
   */
  declare caTaxAmountInSecondCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Amount In Third Currency.
   */
  declare caTaxAmountInThirdCurrency: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Down Payment Tax Account.
   * Maximum length: 10.
   */
  declare caDownPaymentTaxAccount: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Down Payment Offset Tax Account.
   * Maximum length: 10.
   */
  declare caDownPaymentOffsetTaxAccount: DeserializedType<T, 'Edm.String'>;
  /**
   * Tax Jurisdiction.
   * Maximum length: 15.
   */
  declare taxJurisdiction: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Tax Date.
   * @nullable
   */
  declare caTaxDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Withholding Tax Code.
   * Maximum length: 2.
   */
  declare withholdingTaxCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Withholding Tax Supplement.
   * Maximum length: 2.
   */
  declare caWithholdingTaxSupplement: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Withholding Tax Category.
   * Maximum length: 1.
   */
  declare caWithholdingTaxCategory: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Base Amount For Withholding Tax.
   */
  declare caBaseAmountForWithholdingTax: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Withholding Tax Amount.
   */
  declare caWithholdingTaxAmount: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Withholding Tax Percentage.
   * Maximum length: 7.
   */
  declare caWithholdingTaxPercentage: DeserializedType<T, 'Edm.String'>;
  /**
   * Withholding Tax Certificate.
   * Maximum length: 10.
   */
  declare withholdingTaxCertificate: DeserializedType<T, 'Edm.String'>;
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
   * Ca Payment Method.
   * Maximum length: 1.
   */
  declare caPaymentMethod: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Payment Company Code.
   * Maximum length: 4.
   */
  declare caPaymentCompanyCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Grouping For Payment.
   * Maximum length: 10.
   */
  declare caGroupingForPayment: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Payment Specification Category.
   * Maximum length: 1.
   */
  declare caPaymentSpecificationCategory: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Clearing Status.
   * Maximum length: 1.
   */
  declare caClearingStatus: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Clearing Date.
   * @nullable
   */
  declare caClearingDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Clearing Document Number.
   * Maximum length: 12.
   */
  declare caClearingDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Posting Date Of Clearing Doc.
   * @nullable
   */
  declare caPostingDateOfClearingDoc?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Clearing Reason.
   * Maximum length: 2.
   */
  declare caClearingReason: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Clearing Currency.
   * Maximum length: 3.
   */
  declare caClearingCurrency: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Clearing Amount In Clearing Crcy.
   */
  declare caClearingAmountInClearingCrcy: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Tax Amount In Clearing Crcy.
   */
  declare caTaxAmountInClearingCrcy: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Value Date For Clearing.
   * @nullable
   */
  declare caValueDateForClearing?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Clearing Restriction Code.
   * Maximum length: 1.
   */
  declare caClearingRestrictionCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Clearing Posting Is Reset.
   */
  declare caClearingPostingIsReset: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Item Is Withdrawn.
   */
  declare caItemIsWithdrawn: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Item Is Excluded From Dunning.
   */
  declare caItemIsExcludedFromDunning: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Dunning Procedure.
   * Maximum length: 2.
   */
  declare caDunningProcedure: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Grpg Code For Transf To Coll Agcy.
   * Maximum length: 3.
   */
  declare caGrpgCodeForTransfToCollAgcy: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Is Included In Collection Case.
   */
  declare caIsIncludedInCollectionCase: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Cash Planning Group.
   * Maximum length: 10.
   */
  declare cashPlanningGroup: DeserializedType<T, 'Edm.String'>;
  /**
   * Planning Level.
   * Maximum length: 2.
   */
  declare planningLevel: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Additional Days For Cash Mgmt.
   * Maximum length: 2.
   */
  declare caAdditionalDaysForCashMgmt: DeserializedType<T, 'Edm.String'>;
  /**
   * Planned Amt In Transaction Crcy.
   */
  declare plannedAmtInTransactionCrcy: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Altv Bp For Payment.
   * Maximum length: 10.
   */
  declare caAltvBpForPayment: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Bank Of Altv Bp For Payment.
   * Maximum length: 4.
   */
  declare caBankOfAltvBpForPayment: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Address Of Altv Bp For Payment.
   * Maximum length: 10.
   */
  declare caAddressOfAltvBpForPayment: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Card Of Altv Bp For Payment.
   * Maximum length: 6.
   */
  declare caCardOfAltvBpForPayment: DeserializedType<T, 'Edm.String'>;
  /**
   * Cagl Posting Currency.
   * Maximum length: 3.
   */
  declare caglPostingCurrency: DeserializedType<T, 'Edm.String'>;
  /**
   * Cagl Posting Amount.
   */
  declare caglPostingAmount: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Cagl Posting Tax Amount.
   */
  declare caglPostingTaxAmount: DeserializedType<T, 'Edm.Decimal'>;
  /**
   * Ca Is Separate Line Item In Gl.
   */
  declare caIsSeparateLineItemInGl: DeserializedType<T, 'Edm.Boolean'>;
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
   * Ca Payment Pre Notification Code.
   * Maximum length: 1.
   */
  declare caPaymentPreNotificationCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Casepa Pre Notification Number.
   * Maximum length: 16.
   */
  declare casepaPreNotificationNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Casepa Pre Notif Origin Code.
   * Maximum length: 2.
   */
  declare casepaPreNotifOriginCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Casepa Pre Notif Execution Date.
   * @nullable
   */
  declare casepaPreNotifExecutionDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Casepa Pre Notification Rqmt Code.
   * Maximum length: 1.
   */
  declare casepaPreNotificationRqmtCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Revenue Distr Final Recipient.
   * Maximum length: 12.
   */
  declare caRevenueDistrFinalRecipient: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Revenue Distr Current Status.
   * Maximum length: 1.
   */
  declare caRevenueDistrCurrentStatus: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Revenue Distr Last Status.
   * Maximum length: 1.
   */
  declare caRevenueDistrLastStatus: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Current Factoring Status Of Rbl.
   * Maximum length: 1.
   */
  declare caCurrentFactoringStatusOfRbl: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Factoring Check Sts For Clrg Info.
   * Maximum length: 1.
   */
  declare caFactoringCheckStsForClrgInfo: DeserializedType<T, 'Edm.String'>;
  /**
   * Sepa Mandate Ca Internal Id.
   * Maximum length: 6.
   */
  declare sepaMandateCaInternalId: DeserializedType<T, 'Edm.String'>;
  /**
   * Sap Messages.
   */
  declare sapMessages: Sap_Message<T>[];
  /**
   * One-to-many navigation property to the {@link BpItemBusLock} entity.
   */
  declare bpItemBusLock: BpItemBusLock<T>[];
  /**
   * One-to-one navigation property to the {@link DocumentHeader} entity.
   */
  declare docHeader?: DocumentHeader<T> | null;

  constructor(_entityApi: BpItemApi<T>) {
    super(_entityApi);
  }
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
