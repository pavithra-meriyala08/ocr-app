/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { CreateRequestBuilder, DeleteRequestBuilder, GetAllRequestBuilder, GetByKeyRequestBuilder, RequestBuilder, UpdateRequestBuilder } from '@sap-cloud-sdk/odata-v4';
import { DocumentHeader } from './DocumentHeader';
/**
 * Request builder class for operations supported on the {@link DocumentHeader} entity.
 */
export class DocumentHeaderRequestBuilder extends RequestBuilder {
    /**
     * Returns a request builder for querying all `DocumentHeader` entities.
     * @returns A request builder for creating requests to retrieve all `DocumentHeader` entities.
     */
    getAll() {
        return new GetAllRequestBuilder(this.entityApi);
    }
    /**
     * Returns a request builder for creating a `DocumentHeader` entity.
     * @param entity The entity to be created
     * @returns A request builder for creating requests that create an entity of type `DocumentHeader`.
     */
    create(entity) {
        return new CreateRequestBuilder(this.entityApi, entity);
    }
    /**
     * Returns a request builder for retrieving one `DocumentHeader` entity based on its keys.
     * @param caDocumentNumber Key property. See {@link DocumentHeader.caDocumentNumber}.
     * @returns A request builder for creating requests to retrieve one `DocumentHeader` entity based on its keys.
     */
    getByKey(caDocumentNumber) {
        return new GetByKeyRequestBuilder(this.entityApi, {
            CADocumentNumber: caDocumentNumber
        });
    }
    /**
     * Returns a request builder for updating an entity of type `DocumentHeader`.
     * @param entity The entity to be updated
     * @returns A request builder for creating requests that update an entity of type `DocumentHeader`.
     */
    update(entity) {
        return new UpdateRequestBuilder(this.entityApi, entity);
    }
    delete(caDocumentNumberOrEntity) {
        return new DeleteRequestBuilder(this.entityApi, caDocumentNumberOrEntity instanceof DocumentHeader
            ? caDocumentNumberOrEntity
            : { CADocumentNumber: caDocumentNumberOrEntity });
    }
}
//# sourceMappingURL=DocumentHeaderRequestBuilder.js.map