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
import { GlItem } from './GlItem';

/**
 * Request builder class for operations supported on the {@link GlItem} entity.
 */
export class GlItemRequestBuilder<
  T extends DeSerializers = DefaultDeSerializers
> extends RequestBuilder<GlItem<T>, T> {
  /**
   * Returns a request builder for querying all `GlItem` entities.
   * @returns A request builder for creating requests to retrieve all `GlItem` entities.
   */
  getAll(): GetAllRequestBuilder<GlItem<T>, T> {
    return new GetAllRequestBuilder<GlItem<T>, T>(this.entityApi);
  }

  /**
   * Returns a request builder for creating a `GlItem` entity.
   * @param entity The entity to be created
   * @returns A request builder for creating requests that create an entity of type `GlItem`.
   */
  create(entity: GlItem<T>): CreateRequestBuilder<GlItem<T>, T> {
    return new CreateRequestBuilder<GlItem<T>, T>(this.entityApi, entity);
  }

  /**
   * Returns a request builder for retrieving one `GlItem` entity based on its keys.
   * @param caDocumentNumber Key property. See {@link GlItem.caDocumentNumber}.
   * @param caglItemNumber Key property. See {@link GlItem.caglItemNumber}.
   * @returns A request builder for creating requests to retrieve one `GlItem` entity based on its keys.
   */
  getByKey(
    caDocumentNumber: DeserializedType<T, 'Edm.String'>,
    caglItemNumber: DeserializedType<T, 'Edm.String'>
  ): GetByKeyRequestBuilder<GlItem<T>, T> {
    return new GetByKeyRequestBuilder<GlItem<T>, T>(this.entityApi, {
      CADocumentNumber: caDocumentNumber,
      CAGLItemNumber: caglItemNumber
    });
  }

  /**
   * Returns a request builder for updating an entity of type `GlItem`.
   * @param entity The entity to be updated
   * @returns A request builder for creating requests that update an entity of type `GlItem`.
   */
  update(entity: GlItem<T>): UpdateRequestBuilder<GlItem<T>, T> {
    return new UpdateRequestBuilder<GlItem<T>, T>(this.entityApi, entity);
  }

  /**
   * Returns a request builder for deleting an entity of type `GlItem`.
   * @param caDocumentNumber Key property. See {@link GlItem.caDocumentNumber}.
   * @param caglItemNumber Key property. See {@link GlItem.caglItemNumber}.
   * @returns A request builder for creating requests that delete an entity of type `GlItem`.
   */
  delete(
    caDocumentNumber: string,
    caglItemNumber: string
  ): DeleteRequestBuilder<GlItem<T>, T>;
  /**
   * Returns a request builder for deleting an entity of type `GlItem`.
   * @param entity Pass the entity to be deleted.
   * @returns A request builder for creating requests that delete an entity of type `GlItem` by taking the entity as a parameter.
   */
  delete(entity: GlItem<T>): DeleteRequestBuilder<GlItem<T>, T>;
  delete(
    caDocumentNumberOrEntity: any,
    caglItemNumber?: string
  ): DeleteRequestBuilder<GlItem<T>, T> {
    return new DeleteRequestBuilder<GlItem<T>, T>(
      this.entityApi,
      caDocumentNumberOrEntity instanceof GlItem
        ? caDocumentNumberOrEntity
        : {
            CADocumentNumber: caDocumentNumberOrEntity!,
            CAGLItemNumber: caglItemNumber!
          }
    );
  }
}
