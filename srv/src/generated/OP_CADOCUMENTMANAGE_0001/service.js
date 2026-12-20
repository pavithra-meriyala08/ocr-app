/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { BpItemApi } from './BpItemApi';
import { BpItemBusLockApi } from './BpItemBusLockApi';
import { BpItemLogicalApi } from './BpItemLogicalApi';
import { DocumentHeaderApi } from './DocumentHeaderApi';
import { GlItemApi } from './GlItemApi';
import { defaultDeSerializers, mergeDefaultDeSerializersWith } from '@sap-cloud-sdk/odata-v4';
import { batch, changeset } from './BatchRequest';
export function opCadocumentmanage0001(deSerializers = defaultDeSerializers) {
    return new OpCadocumentmanage0001(mergeDefaultDeSerializersWith(deSerializers));
}
class OpCadocumentmanage0001 {
    constructor(deSerializers) {
        this.apis = {};
        this.deSerializers = deSerializers;
    }
    initApi(key, entityApi) {
        if (!this.apis[key]) {
            this.apis[key] = entityApi._privateFactory(this.deSerializers);
        }
        return this.apis[key];
    }
    get bpItemApi() {
        const api = this.initApi('bpItemApi', BpItemApi);
        const linkedApis = [
            this.initApi('bpItemBusLockApi', BpItemBusLockApi),
            this.initApi('documentHeaderApi', DocumentHeaderApi)
        ];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get bpItemBusLockApi() {
        const api = this.initApi('bpItemBusLockApi', BpItemBusLockApi);
        const linkedApis = [
            this.initApi('bpItemApi', BpItemApi),
            this.initApi('documentHeaderApi', DocumentHeaderApi)
        ];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get bpItemLogicalApi() {
        const api = this.initApi('bpItemLogicalApi', BpItemLogicalApi);
        const linkedApis = [this.initApi('documentHeaderApi', DocumentHeaderApi)];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get documentHeaderApi() {
        const api = this.initApi('documentHeaderApi', DocumentHeaderApi);
        const linkedApis = [
            this.initApi('bpItemApi', BpItemApi),
            this.initApi('glItemApi', GlItemApi)
        ];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get glItemApi() {
        const api = this.initApi('glItemApi', GlItemApi);
        const linkedApis = [this.initApi('documentHeaderApi', DocumentHeaderApi)];
        api._addNavigationProperties(linkedApis);
        return api;
    }
    get batch() {
        return batch;
    }
    get changeset() {
        return changeset;
    }
}
//# sourceMappingURL=service.js.map