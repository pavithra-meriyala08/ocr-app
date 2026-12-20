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
export class DocumentHeader<T extends DeSerializers = DefaultDeSerializers>
  extends Entity
  implements DocumentHeaderType<T>
{
  /**
   * Technical entity name for DocumentHeader.
   */
  static override _entityName = 'DocumentHeader';
  /**
   * Default url path for the according service.
   */
  static override _defaultBasePath = '/';
  /**
   * All key fields of the DocumentHeader entity.
   */
  static _keys = ['CADocumentNumber'];
  /**
   * Ca Document Number.
   * Maximum length: 12.
   */
  declare caDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Created By User.
   * Maximum length: 12.
   */
  declare createdByUser: DeserializedType<T, 'Edm.String'>;
  /**
   * Creation Date.
   * @nullable
   */
  declare creationDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Creation Time.
   */
  declare creationTime: DeserializedType<T, 'Edm.TimeOfDay'>;
  /**
   * Ca Tax Company Code.
   * Maximum length: 4.
   */
  declare caTaxCompanyCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Storage Location Of Tax Suplmnt.
   * Maximum length: 2.
   */
  declare caStorageLocationOfTaxSuplmnt: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Tax Code Was Exchanged.
   */
  declare caTaxCodeWasExchanged: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Tax Reporting Date.
   * @nullable
   */
  declare taxReportingDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Reconciliation Key.
   * Maximum length: 12.
   */
  declare caReconciliationKey: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Separate Doc Is Created In Gl.
   */
  declare caSeparateDocIsCreatedInGl: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Requested Period For Gl Transfer.
   * Maximum length: 2.
   */
  declare caRequestedPeriodForGlTransfer: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Application Area.
   * Maximum length: 1.
   */
  declare caApplicationArea: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Type.
   * Maximum length: 2.
   */
  declare caDocumentType: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Origin Code.
   * Maximum length: 2.
   */
  declare caDocumentOriginCode: DeserializedType<T, 'Edm.String'>;
  /**
   * Transaction Currency.
   * Maximum length: 3.
   */
  declare transactionCurrency: DeserializedType<T, 'Edm.String'>;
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
   * Exchange Rate Date.
   * @nullable
   */
  declare exchangeRateDate?: DeserializedType<T, 'Edm.Date'> | null;
  /**
   * Ca Reference Document.
   * Maximum length: 16.
   */
  declare caReferenceDocument: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Return Reason.
   * Maximum length: 3.
   */
  declare caReturnReason: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Posting Reason.
   * Maximum length: 2.
   */
  declare caPostingReason: DeserializedType<T, 'Edm.String'>;
  /**
   * Reference Document Type.
   * Maximum length: 5.
   */
  declare referenceDocumentType: DeserializedType<T, 'Edm.String'>;
  /**
   * Original Reference Document.
   * Maximum length: 20.
   */
  declare originalReferenceDocument: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Reversed Document Number.
   * Maximum length: 12.
   */
  declare caReversedDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Clearing Information.
   * Maximum length: 1.
   */
  declare caClearingInformation: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Reversal Document Number.
   * Maximum length: 12.
   */
  declare caReversalDocumentNumber: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Supplements.
   * Maximum length: 1.
   */
  declare caDocumentSupplements: DeserializedType<T, 'Edm.String'>;
  /**
   * Logical System.
   * Maximum length: 10.
   */
  declare logicalSystem: DeserializedType<T, 'Edm.String'>;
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
   * Ca Document Transaction Class.
   * Maximum length: 1.
   */
  declare caDocumentTransactionClass: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Doc Contains Cash Flow Items.
   */
  declare caDocContainsCashFlowItems: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Document Class.
   * Maximum length: 1.
   */
  declare caDocumentClass: DeserializedType<T, 'Edm.String'>;
  /**
   * Ca Document Version.
   * Maximum length: 3.
   */
  declare caDocumentVersion: DeserializedType<T, 'Edm.String'>;
  /**
   * Is Individual Posting.
   */
  declare isIndividualPosting: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Ca Document Is Aged.
   */
  declare caDocumentIsAged: DeserializedType<T, 'Edm.Boolean'>;
  /**
   * Sap Messages.
   */
  declare sapMessages: Sap_Message<T>[];
  /**
   * One-to-many navigation property to the {@link BpItem} entity.
   */
  declare bpItem: BpItem<T>[];
  /**
   * One-to-many navigation property to the {@link GlItem} entity.
   */
  declare glItem: GlItem<T>[];

  constructor(_entityApi: DocumentHeaderApi<T>) {
    super(_entityApi);
  }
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
