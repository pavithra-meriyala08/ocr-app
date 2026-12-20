/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { CreateRequestBuilder, DeleteRequestBuilder, GetAllRequestBuilder, GetByKeyRequestBuilder, RequestBuilder, UpdateRequestBuilder } from '@sap-cloud-sdk/odata-v4';
import { BpItem } from './BpItem';
/**
 * Request builder class for operations supported on the {@link BpItem} entity.
 */
export class BpItemRequestBuilder extends RequestBuilder {
    /**
     * Returns a request builder for querying all `BpItem` entities.
     * @returns A request builder for creating requests to retrieve all `BpItem` entities.
     */
    getAll() {
        return new GetAllRequestBuilder(this.entityApi);
    }
    /**
     * Returns a request builder for creating a `BpItem` entity.
     * @param entity The entity to be created
     * @returns A request builder for creating requests that create an entity of type `BpItem`.
     */
    create(entity) {
        return new CreateRequestBuilder(this.entityApi, entity);
    }
    /**
     * Returns a request builder for retrieving one `BpItem` entity based on its keys.
     * @param caDocumentNumber Key property. See {@link BpItem.caDocumentNumber}.
     * @param caRepetitionItemNumber Key property. See {@link BpItem.caRepetitionItemNumber}.
     * @param cabpItemNumber Key property. See {@link BpItem.cabpItemNumber}.
     * @param caSubItemNumber Key property. See {@link BpItem.caSubItemNumber}.
     * @returns A request builder for creating requests to retrieve one `BpItem` entity based on its keys.
     */
    getByKey(caDocumentNumber, caRepetitionItemNumber, cabpItemNumber, caSubItemNumber) {
        return new GetByKeyRequestBuilder(this.entityApi, {
            CADocumentNumber: caDocumentNumber,
            CARepetitionItemNumber: caRepetitionItemNumber,
            CABPItemNumber: cabpItemNumber,
            CASubItemNumber: caSubItemNumber
        });
    }
    /**
     * Returns a request builder for updating an entity of type `BpItem`.
     * @param entity The entity to be updated
     * @returns A request builder for creating requests that update an entity of type `BpItem`.
     */
    update(entity) {
        return new UpdateRequestBuilder(this.entityApi, entity);
    }
    delete(caDocumentNumberOrEntity, caRepetitionItemNumber, cabpItemNumber, caSubItemNumber) {
        return new DeleteRequestBuilder(this.entityApi, caDocumentNumberOrEntity instanceof BpItem
            ? caDocumentNumberOrEntity
            : {
                CADocumentNumber: caDocumentNumberOrEntity,
                CARepetitionItemNumber: caRepetitionItemNumber,
                CABPItemNumber: cabpItemNumber,
                CASubItemNumber: caSubItemNumber
            });
    }
}
//# sourceMappingURL=BpItemRequestBuilder.js.map