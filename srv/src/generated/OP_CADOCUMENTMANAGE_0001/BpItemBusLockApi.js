/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { BpItemBusLock } from './BpItemBusLock';
import { BpItemBusLockRequestBuilder } from './BpItemBusLockRequestBuilder';
import { Sap_Message } from './Sap_Message';
import { CustomField, defaultDeSerializers, AllFields, entityBuilder, FieldBuilder, OneToOneLink } from '@sap-cloud-sdk/odata-v4';
export class BpItemBusLockApi {
    constructor(deSerializers = defaultDeSerializers) {
        this.entityConstructor = BpItemBusLock;
        this.deSerializers = deSerializers;
    }
    /**
     * Do not use this method or the constructor directly.
     * Use the service function as described in the documentation to get an API instance.
     */
    static _privateFactory(deSerializers = defaultDeSerializers) {
        return new BpItemBusLockApi(deSerializers);
    }
    _addNavigationProperties(linkedApis) {
        this.navigationPropertyFields = {
            BP_ITEM: new OneToOneLink('_BPItem', this, linkedApis[0]),
            DOC_HEADER: new OneToOneLink('_DocHeader', this, linkedApis[1])
        };
        return this;
    }
    requestBuilder() {
        return new BpItemBusLockRequestBuilder(this);
    }
    entityBuilder() {
        return entityBuilder(this);
    }
    customField(fieldName, isNullable = false) {
        return new CustomField(fieldName, this.entityConstructor, this.deSerializers, isNullable);
    }
    get fieldBuilder() {
        if (!this._fieldBuilder) {
            this._fieldBuilder = new FieldBuilder(BpItemBusLock, this.deSerializers);
        }
        return this._fieldBuilder;
    }
    get schema() {
        if (!this._schema) {
            const fieldBuilder = this.fieldBuilder;
            this._schema = {
                /**
                 * Static representation of the {@link caDocumentNumber} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                CA_DOCUMENT_NUMBER: fieldBuilder.buildEdmTypeField('CADocumentNumber', 'Edm.String', false),
                /**
                 * Static representation of the {@link caRepetitionItemNumber} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                CA_REPETITION_ITEM_NUMBER: fieldBuilder.buildEdmTypeField('CARepetitionItemNumber', 'Edm.String', false),
                /**
                 * Static representation of the {@link cabpItemNumber} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                CABP_ITEM_NUMBER: fieldBuilder.buildEdmTypeField('CABPItemNumber', 'Edm.String', false),
                /**
                 * Static representation of the {@link caSubItemNumber} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                CA_SUB_ITEM_NUMBER: fieldBuilder.buildEdmTypeField('CASubItemNumber', 'Edm.String', false),
                /**
                 * Static representation of the {@link caBusinessProcess} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                CA_BUSINESS_PROCESS: fieldBuilder.buildEdmTypeField('CABusinessProcess', 'Edm.String', false),
                /**
                 * Static representation of the {@link caBusinessLockReason} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                CA_BUSINESS_LOCK_REASON: fieldBuilder.buildEdmTypeField('CABusinessLockReason', 'Edm.String', false),
                /**
                 * Static representation of the {@link caBusinessLockValidFrom} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                CA_BUSINESS_LOCK_VALID_FROM: fieldBuilder.buildEdmTypeField('CABusinessLockValidFrom', 'Edm.Date', false),
                /**
                 * Static representation of the {@link caBusinessLockValidTo} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                CA_BUSINESS_LOCK_VALID_TO: fieldBuilder.buildEdmTypeField('CABusinessLockValidTo', 'Edm.Date', false),
                /**
                 * Static representation of the {@link sapMessages} property for query construction.
                 * Use to reference this property in query operations such as 'select' in the fluent request API.
                 */
                SAP_MESSAGES: fieldBuilder.buildCollectionField('SAP__Messages', Sap_Message, false),
                ...this.navigationPropertyFields,
                /**
                 *
                 * All fields selector.
                 */
                ALL_FIELDS: new AllFields('*', BpItemBusLock)
            };
        }
        return this._schema;
    }
}
//# sourceMappingURL=BpItemBusLockApi.js.map