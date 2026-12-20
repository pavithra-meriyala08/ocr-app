/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { CreateRequestBuilder, DeleteRequestBuilder, GetAllRequestBuilder, GetByKeyRequestBuilder, RequestBuilder, UpdateRequestBuilder } from '@sap-cloud-sdk/odata-v4';
import { BpItemLogical } from './BpItemLogical';
/**
 * Request builder class for operations supported on the {@link BpItemLogical} entity.
 */
export class BpItemLogicalRequestBuilder extends RequestBuilder {
    /**
     * Returns a request builder for querying all `BpItemLogical` entities.
     * @returns A request builder for creating requests to retrieve all `BpItemLogical` entities.
     */
    getAll() {
        return new GetAllRequestBuilder(this.entityApi);
    }
    /**
     * Returns a request builder for creating a `BpItemLogical` entity.
     * @param entity The entity to be created
     * @returns A request builder for creating requests that create an entity of type `BpItemLogical`.
     */
    create(entity) {
        return new CreateRequestBuilder(this.entityApi, entity);
    }
    /**
     * Returns a request builder for retrieving one `BpItemLogical` entity based on its keys.
     * @param caDocumentNumber Key property. See {@link BpItemLogical.caDocumentNumber}.
     * @param caRepetitionItemNumber Key property. See {@link BpItemLogical.caRepetitionItemNumber}.
     * @param cabpItemNumber Key property. See {@link BpItemLogical.cabpItemNumber}.
     * @param caSubItemNumber Key property. See {@link BpItemLogical.caSubItemNumber}.
     * @returns A request builder for creating requests to retrieve one `BpItemLogical` entity based on its keys.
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
     * Returns a request builder for updating an entity of type `BpItemLogical`.
     * @param entity The entity to be updated
     * @returns A request builder for creating requests that update an entity of type `BpItemLogical`.
     */
    update(entity) {
        return new UpdateRequestBuilder(this.entityApi, entity);
    }
    delete(caDocumentNumberOrEntity, caRepetitionItemNumber, cabpItemNumber, caSubItemNumber) {
        return new DeleteRequestBuilder(this.entityApi, caDocumentNumberOrEntity instanceof BpItemLogical
            ? caDocumentNumberOrEntity
            : {
                CADocumentNumber: caDocumentNumberOrEntity,
                CARepetitionItemNumber: caRepetitionItemNumber,
                CABPItemNumber: cabpItemNumber,
                CASubItemNumber: caSubItemNumber
            });
    }
}
//# sourceMappingURL=BpItemLogicalRequestBuilder.js.map