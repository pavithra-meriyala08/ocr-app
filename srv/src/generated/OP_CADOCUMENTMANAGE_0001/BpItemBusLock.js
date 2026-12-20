/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { Entity } from '@sap-cloud-sdk/odata-v4';
/**
 * This class represents the entity "BPItemBusLock" of service "com.sap.gateway.srvd_a2x.api_cadocumentmanage.v0001".
 */
export class BpItemBusLock extends Entity {
    constructor(_entityApi) {
        super(_entityApi);
    }
}
/**
 * Technical entity name for BpItemBusLock.
 */
BpItemBusLock._entityName = 'BPItemBusLock';
/**
 * Default url path for the according service.
 */
BpItemBusLock._defaultBasePath = '/';
/**
 * All key fields of the BpItemBusLock entity.
 */
BpItemBusLock._keys = [
    'CADocumentNumber',
    'CARepetitionItemNumber',
    'CABPItemNumber',
    'CASubItemNumber',
    'CABusinessProcess',
    'CABusinessLockReason',
    'CABusinessLockValidFrom',
    'CABusinessLockValidTo'
];
//# sourceMappingURL=BpItemBusLock.js.map