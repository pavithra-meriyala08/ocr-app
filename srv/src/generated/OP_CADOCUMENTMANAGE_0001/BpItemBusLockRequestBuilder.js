/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { CreateRequestBuilder, DeleteRequestBuilder, GetAllRequestBuilder, GetByKeyRequestBuilder, RequestBuilder, UpdateRequestBuilder } from '@sap-cloud-sdk/odata-v4';
import { BpItemBusLock } from './BpItemBusLock';
/**
 * Request builder class for operations supported on the {@link BpItemBusLock} entity.
 */
export class BpItemBusLockRequestBuilder extends RequestBuilder {
    /**
     * Returns a request builder for querying all `BpItemBusLock` entities.
     * @returns A request builder for creating requests to retrieve all `BpItemBusLock` entities.
     */
    getAll() {
        return new GetAllRequestBuilder(this.entityApi);
    }
    /**
     * Returns a request builder for creating a `BpItemBusLock` entity.
     * @param entity The entity to be created
     * @returns A request builder for creating requests that create an entity of type `BpItemBusLock`.
     */
    create(entity) {
        return new CreateRequestBuilder(this.entityApi, entity);
    }
    /**
     * Returns a request builder for retrieving one `BpItemBusLock` entity based on its keys.
     * @param caDocumentNumber Key property. See {@link BpItemBusLock.caDocumentNumber}.
     * @param caRepetitionItemNumber Key property. See {@link BpItemBusLock.caRepetitionItemNumber}.
     * @param cabpItemNumber Key property. See {@link BpItemBusLock.cabpItemNumber}.
     * @param caSubItemNumber Key property. See {@link BpItemBusLock.caSubItemNumber}.
     * @param caBusinessProcess Key property. See {@link BpItemBusLock.caBusinessProcess}.
     * @param caBusinessLockReason Key property. See {@link BpItemBusLock.caBusinessLockReason}.
     * @param caBusinessLockValidFrom Key property. See {@link BpItemBusLock.caBusinessLockValidFrom}.
     * @param caBusinessLockValidTo Key property. See {@link BpItemBusLock.caBusinessLockValidTo}.
     * @returns A request builder for creating requests to retrieve one `BpItemBusLock` entity based on its keys.
     */
    getByKey(caDocumentNumber, caRepetitionItemNumber, cabpItemNumber, caSubItemNumber, caBusinessProcess, caBusinessLockReason, caBusinessLockValidFrom, caBusinessLockValidTo) {
        return new GetByKeyRequestBuilder(this.entityApi, {
            CADocumentNumber: caDocumentNumber,
            CARepetitionItemNumber: caRepetitionItemNumber,
            CABPItemNumber: cabpItemNumber,
            CASubItemNumber: caSubItemNumber,
            CABusinessProcess: caBusinessProcess,
            CABusinessLockReason: caBusinessLockReason,
            CABusinessLockValidFrom: caBusinessLockValidFrom,
            CABusinessLockValidTo: caBusinessLockValidTo
        });
    }
    /**
     * Returns a request builder for updating an entity of type `BpItemBusLock`.
     * @param entity The entity to be updated
     * @returns A request builder for creating requests that update an entity of type `BpItemBusLock`.
     */
    update(entity) {
        return new UpdateRequestBuilder(this.entityApi, entity);
    }
    delete(caDocumentNumberOrEntity, caRepetitionItemNumber, cabpItemNumber, caSubItemNumber, caBusinessProcess, caBusinessLockReason, caBusinessLockValidFrom, caBusinessLockValidTo) {
        return new DeleteRequestBuilder(this.entityApi, caDocumentNumberOrEntity instanceof BpItemBusLock
            ? caDocumentNumberOrEntity
            : {
                CADocumentNumber: caDocumentNumberOrEntity,
                CARepetitionItemNumber: caRepetitionItemNumber,
                CABPItemNumber: cabpItemNumber,
                CASubItemNumber: caSubItemNumber,
                CABusinessProcess: caBusinessProcess,
                CABusinessLockReason: caBusinessLockReason,
                CABusinessLockValidFrom: caBusinessLockValidFrom,
                CABusinessLockValidTo: caBusinessLockValidTo
            });
    }
}
//# sourceMappingURL=BpItemBusLockRequestBuilder.js.map