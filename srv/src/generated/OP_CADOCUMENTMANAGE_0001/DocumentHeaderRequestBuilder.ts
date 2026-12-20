/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */

import {
  CreateRequestBuilder,
  DeSerializers,
  DefaultDeSerializers,
  DeleteRequestBuilder,
  DeserializedType,
  GetAllRequestBuilder,
  GetByKeyRequestBuilder,
  RequestBuilder,
  UpdateRequestBuilder
} from '@sap-cloud-sdk/odata-v4';
import { DocumentHeader } from './DocumentHeader';

/**
 * Request builder class for operations supported on the {@link DocumentHeader} entity.
 */
export class DocumentHeaderRequestBuilder<
  T extends DeSerializers = DefaultDeSerializers
> extends RequestBuilder<DocumentHeader<T>, T> {
  /**
   * Returns a request builder for querying all `DocumentHeader` entities.
   * @returns A request builder for creating requests to retrieve all `DocumentHeader` entities.
   */
  getAll(): GetAllRequestBuilder<DocumentHeader<T>, T> {
    return new GetAllRequestBuilder<DocumentHeader<T>, T>(this.entityApi);
  }

  /**
   * Returns a request builder for creating a `DocumentHeader` entity.
   * @param entity The entity to be created
   * @returns A request builder for creating requests that create an entity of type `DocumentHeader`.
   */
  create(
    entity: DocumentHeader<T>
  ): CreateRequestBuilder<DocumentHeader<T>, T> {
    return new CreateRequestBuilder<DocumentHeader<T>, T>(
      this.entityApi,
      entity
    );
  }

  /**
   * Returns a request builder for retrieving one `DocumentHeader` entity based on its keys.
   * @param caDocumentNumber Key property. See {@link DocumentHeader.caDocumentNumber}.
   * @returns A request builder for creating requests to retrieve one `DocumentHeader` entity based on its keys.
   */
  getByKey(
    caDocumentNumber: DeserializedType<T, 'Edm.String'>
  ): GetByKeyRequestBuilder<DocumentHeader<T>, T> {
    return new GetByKeyRequestBuilder<DocumentHeader<T>, T>(this.entityApi, {
      CADocumentNumber: caDocumentNumber
    });
  }

  /**
   * Returns a request builder for updating an entity of type `DocumentHeader`.
   * @param entity The entity to be updated
   * @returns A request builder for creating requests that update an entity of type `DocumentHeader`.
   */
  update(
    entity: DocumentHeader<T>
  ): UpdateRequestBuilder<DocumentHeader<T>, T> {
    return new UpdateRequestBuilder<DocumentHeader<T>, T>(
      this.entityApi,
      entity
    );
  }

  /**
   * Returns a request builder for deleting an entity of type `DocumentHeader`.
   * @param caDocumentNumber Key property. See {@link DocumentHeader.caDocumentNumber}.
   * @returns A request builder for creating requests that delete an entity of type `DocumentHeader`.
   */
  delete(caDocumentNumber: string): DeleteRequestBuilder<DocumentHeader<T>, T>;
  /**
   * Returns a request builder for deleting an entity of type `DocumentHeader`.
   * @param entity Pass the entity to be deleted.
   * @returns A request builder for creating requests that delete an entity of type `DocumentHeader` by taking the entity as a parameter.
   */
  delete(entity: DocumentHeader<T>): DeleteRequestBuilder<DocumentHeader<T>, T>;
  delete(
    caDocumentNumberOrEntity: any
  ): DeleteRequestBuilder<DocumentHeader<T>, T> {
    return new DeleteRequestBuilder<DocumentHeader<T>, T>(
      this.entityApi,
      caDocumentNumberOrEntity instanceof DocumentHeader
        ? caDocumentNumberOrEntity
        : { CADocumentNumber: caDocumentNumberOrEntity! }
    );
  }
}
