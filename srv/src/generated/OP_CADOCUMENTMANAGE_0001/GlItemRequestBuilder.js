/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { CreateRequestBuilder, DeleteRequestBuilder, GetAllRequestBuilder, GetByKeyRequestBuilder, RequestBuilder, UpdateRequestBuilder } from '@sap-cloud-sdk/odata-v4';
import { GlItem } from './GlItem';
/**
 * Request builder class for operations supported on the {@link GlItem} entity.
 */
export class GlItemRequestBuilder extends RequestBuilder {
    /**
     * Returns a request builder for querying all `GlItem` entities.
     * @returns A request builder for creating requests to retrieve all `GlItem` entities.
     */
    getAll() {
        return new GetAllRequestBuilder(this.entityApi);
    }
    /**
     * Returns a request builder for creating a `GlItem` entity.
     * @param entity The entity to be created
     * @returns A request builder for creating requests that create an entity of type `GlItem`.
     */
    create(entity) {
        return new CreateRequestBuilder(this.entityApi, entity);
    }
    /**
     * Returns a request builder for retrieving one `GlItem` entity based on its keys.
     * @param caDocumentNumber Key property. See {@link GlItem.caDocumentNumber}.
     * @param caglItemNumber Key property. See {@link GlItem.caglItemNumber}.
     * @returns A request builder for creating requests to retrieve one `GlItem` entity based on its keys.
     */
    getByKey(caDocumentNumber, caglItemNumber) {
        return new GetByKeyRequestBuilder(this.entityApi, {
            CADocumentNumber: caDocumentNumber,
            CAGLItemNumber: caglItemNumber
        });
    }
    /**
     * Returns a request builder for updating an entity of type `GlItem`.
     * @param entity The entity to be updated
     * @returns A request builder for creating requests that update an entity of type `GlItem`.
     */
    update(entity) {
        return new UpdateRequestBuilder(this.entityApi, entity);
    }
    delete(caDocumentNumberOrEntity, caglItemNumber) {
        return new DeleteRequestBuilder(this.entityApi, caDocumentNumberOrEntity instanceof GlItem
            ? caDocumentNumberOrEntity
            : {
                CADocumentNumber: caDocumentNumberOrEntity,
                CAGLItemNumber: caglItemNumber
            });
    }
}
//# sourceMappingURL=GlItemRequestBuilder.js.map