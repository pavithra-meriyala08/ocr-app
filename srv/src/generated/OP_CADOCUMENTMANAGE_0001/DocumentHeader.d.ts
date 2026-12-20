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
import type { DocumentHeaderApi } from './DocumentHeaderApi';
import { BpItem, BpItemType } from './BpItem';
import { GlItem, GlItemType } from './GlItem';
/**
 * This class represents the entity "DocumentHeader" of service "com.sap.gateway.srvd_a2x.api_cadocumentmanage.v0001".
 */
export declare class DocumentHeader<
  T extends DeSerializers = DefaultDeSerializers
>
  extends Entity
  implements DocumentHeaderType<T>
{
  /**
   * Technical entity name for DocumentHeader.
   */
  static _entityName: string;
  /**
   * Default url path for the according service.
   */
  static _defaultBasePath: string;
  /**
   * All key fields of the DocumentHeader entity.
   */
  static _keys: string[];
  /**
   * Ca Document Number.
   * Maximum length: 12.
   */
  caDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Created By User.
   * Maximum length: 12.
   */
  createdByUser: DeserializedType<T, 'Edm.String'>;
  /**
   * Creation Date.
   * @nullable
   */
  creationDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Creation Time.
   */
  creationTime: DeserializedType<T, 'Edm.TimeOfDay'>;
  /**
   * Ca Tax Company Code.
   * Maximum length: 4.
   */
  caTaxCompanyCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Storage Location Of Tax Suplmnt.
   * Maximum length: 2.
   */
  caStorageLocationOfTaxSuplmnt: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Tax Code Was Exchanged.
   */
  caTaxCodeWasExchanged: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Tax Reporting Date.
   * @nullable
   */
  taxReportingDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Reconciliation Key.
   * Maximum length: 12.
   */
  caReconciliationKey: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Separate Doc Is Created In Gl.
   */
  caSeparateDocIsCreatedInGl: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Requested Period For Gl Transfer.
   * Maximum length: 2.
   */
  caRequestedPeriodForGlTransfer: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Application Area.
   * Maximum length: 1.
   */
  caApplicationArea: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Type.
   * Maximum length: 2.
   */
  caDocumentType: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Origin Code.
   * Maximum length: 2.
   */
  caDocumentOriginCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Transaction Currency.
   * Maximum length: 3.
   */
  transactionCurrency: DeserializedType<T, 'Edm.String'>;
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
   * Exchange Rate Date.
   * @nullable
   */
  exchangeRateDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Reference Document.
   * Maximum length: 16.
   */
  caReferenceDocument: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Return Reason.
   * Maximum length: 3.
   */
  caReturnReason: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Posting Reason.
   * Maximum length: 2.
   */
  caPostingReason: DeserializedType<T, 'Edm.String'>;
  /**
   * Reference Document Type.
   * Maximum length: 5.
   */
  referenceDocumentType: DeserializedType<T, 'Edm.String'>;
  /**
   * Original Reference Document.
   * Maximum length: 20.
   */
  originalReferenceDocument: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Reversed Document Number.
   * Maximum length: 12.
   */
  caReversedDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Clearing Information.
   * Maximum length: 1.
   */
  caClearingInformation: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Reversal Document Number.
   * Maximum length: 12.
   */
  caReversalDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Supplements.
   * Maximum length: 1.
   */
  caDocumentSupplements: DeserializedType<T, 'Edm.String'>;
  /**
   * Logical System.
   * Maximum length: 10.
   */
  logicalSystem: DeserializedType<T, 'Edm.String'>;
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
   * Ca Document Transaction Class.
   * Maximum length: 1.
   */
  caDocumentTransactionClass: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Doc Contains Cash Flow Items.
   */
  caDocContainsCashFlowItems: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Document Class.
   * Maximum length: 1.
   */
  caDocumentClass: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Version.
   * Maximum length: 3.
   */
  caDocumentVersion: DeserializedType<T, 'Edm.String'>;
  /**
   * Is Individual Posting.
   */
  isIndividualPosting: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Document Is Aged.
   */
  caDocumentIsAged: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Sap Messages.
   */
  sapMessages: Sap_Message<T>[];
  /**
   * One-to-many navigation property to the {@link BpItem} entity.
   */
  bpItem: BpItem<T>[];
  /**
   * One-to-many navigation property to the {@link GlItem} entity.
   */
  glItem: GlItem<T>[];
  constructor(_entityApi: DocumentHeaderApi<T>);
}
export interface DocumentHeaderType<
  T extends DeSerializers = DefaultDeSerializers
> {
  caDocumentNumber: DeserializedType<T, 'Edm.String'>;
  createdByUser: DeserializedType<T, 'Edm.String'>;
  creationDate?: DeserializedType<T, 'Edm.Date'> | null;
  creationTime: DeserializedType<T, 'Edm.TimeOfDay'>;
  caTaxCompanyCode: DeserializedType<T, 'Edm.String'>;
  caStorageLocationOfTaxSuplmnt: DeserializedType<T, 'Edm.String'>;
  caTaxCodeWasExchanged: DeserializedType<T, 'Edm.Boolean'>;
  taxReportingDate?: DeserializedType<T, 'Edm.Date'> | null;
  caReconciliationKey: DeserializedType<T, 'Edm.String'>;
  caSeparateDocIsCreatedInGl: DeserializedType<T, 'Edm.Boolean'>;
  caRequestedPeriodForGlTransfer: DeserializedType<T, 'Edm.String'>;
  caApplicationArea: DeserializedType<T, 'Edm.String'>;
  caDocumentType: DeserializedType<T, 'Edm.String'>;
  caDocumentOriginCode: DeserializedType<T, 'Edm.String'>;
  transactionCurrency: DeserializedType<T, 'Edm.String'>;
  documentDate?: DeserializedType<T, 'Edm.Date'> | null;
  caPostingDate?: DeserializedType<T, 'Edm.Date'> | null;
  exchangeRateDate?: DeserializedType<T, 'Edm.Date'> | null;
  caReferenceDocument: DeserializedType<T, 'Edm.String'>;
  caReturnReason: DeserializedType<T, 'Edm.String'>;
  caPostingReason: DeserializedType<T, 'Edm.String'>;
  referenceDocumentType: DeserializedType<T, 'Edm.String'>;
  originalReferenceDocument: DeserializedType<T, 'Edm.String'>;
  caReversedDocumentNumber: DeserializedType<T, 'Edm.String'>;
  caClearingInformation: DeserializedType<T, 'Edm.String'>;
  caReversalDocumentNumber: DeserializedType<T, 'Edm.String'>;
  caDocumentSupplements: DeserializedType<T, 'Edm.String'>;
  logicalSystem: DeserializedType<T, 'Edm.String'>;
  caWorkflowCheckReason: DeserializedType<T, 'Edm.String'>;
  caWorkflowCheckProcess: DeserializedType<T, 'Edm.String'>;
  caDocumentTransactionClass: DeserializedType<T, 'Edm.String'>;
  caDocContainsCashFlowItems: DeserializedType<T, 'Edm.Boolean'>;
  caDocumentClass: DeserializedType<T, 'Edm.String'>;
  caDocumentVersion: DeserializedType<T, 'Edm.String'>;
  isIndividualPosting: DeserializedType<T, 'Edm.Boolean'>;
  caDocumentIsAged: DeserializedType<T, 'Edm.Boolean'>;
  sapMessages: Sap_Message<T>[];
  bpItem: BpItemType<T>[];
  glItem: GlItemType<T>[];
}
