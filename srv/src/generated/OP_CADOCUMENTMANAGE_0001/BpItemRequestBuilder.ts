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
import { BpItem } from './BpItem';

/**
 * Request builder class for operations supported on the {@link BpItem} entity.
 */
export class BpItemRequestBuilder<
  T extends DeSerializers = DefaultDeSerializers
> extends RequestBuilder<BpItem<T>, T> {
  /**
   * Returns a request builder for querying all `BpItem` entities.
   * @returns A request builder for creating requests to retrieve all `BpItem` entities.
   */
  getAll(): GetAllRequestBuilder<BpItem<T>, T> {
    return new GetAllRequestBuilder<BpItem<T>, T>(this.entityApi);
  }

  /**
   * Returns a request builder for creating a `BpItem` entity.
   * @param entity The entity to be created
   * @returns A request builder for creating requests that create an entity of type `BpItem`.
   */
  create(entity: BpItem<T>): CreateRequestBuilder<BpItem<T>, T> {
    return new CreateRequestBuilder<BpItem<T>, T>(this.entityApi, entity);
  }

  /**
   * Returns a request builder for retrieving one `BpItem` entity based on its keys.
   * @param caDocumentNumber Key property. See {@link BpItem.caDocumentNumber}.
   * @param caRepetitionItemNumber Key property. See {@link BpItem.caRepetitionItemNumber}.
   * @param cabpItemNumber Key property. See {@link BpItem.cabpItemNumber}.
   * @param caSubItemNumber Key property. See {@link BpItem.caSubItemNumber}.
   * @returns A request builder for creating requests to retrieve one `BpItem` entity based on its keys.
   */
  getByKey(
    caDocumentNumber: DeserializedType<T, 'Edm.String'>,
    caRepetitionItemNumber: DeserializedType<T, 'Edm.String'>,
    cabpItemNumber: DeserializedType<T, 'Edm.String'>,
    caSubItemNumber: DeserializedType<T, 'Edm.String'>
  ): GetByKeyRequestBuilder<BpItem<T>, T> {
    return new GetByKeyRequestBuilder<BpItem<T>, T>(this.entityApi, {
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
  update(entity: BpItem<T>): UpdateRequestBuilder<BpItem<T>, T> {
    return new UpdateRequestBuilder<BpItem<T>, T>(this.entityApi, entity);
  }

  /**
   * Returns a request builder for deleting an entity of type `BpItem`.
   * @param caDocumentNumber Key property. See {@link BpItem.caDocumentNumber}.
   * @param caRepetitionItemNumber Key property. See {@link BpItem.caRepetitionItemNumber}.
   * @param cabpItemNumber Key property. See {@link BpItem.cabpItemNumber}.
   * @param caSubItemNumber Key property. See {@link BpItem.caSubItemNumber}.
   * @returns A request builder for creating requests that delete an entity of type `BpItem`.
   */
  delete(
    caDocumentNumber: string,
    caRepetitionItemNumber: string,
    cabpItemNumber: string,
    caSubItemNumber: string
  ): DeleteRequestBuilder<BpItem<T>, T>;
  /**
   * Returns a request builder for deleting an entity of type `BpItem`.
   * @param entity Pass the entity to be deleted.
   * @returns A request builder for creating requests that delete an entity of type `BpItem` by taking the entity as a parameter.
   */
  delete(entity: BpItem<T>): DeleteRequestBuilder<BpItem<T>, T>;
  delete(
    caDocumentNumberOrEntity: any,
    caRepetitionItemNumber?: string,
    cabpItemNumber?: string,
    caSubItemNumber?: string
  ): DeleteRequestBuilder<BpItem<T>, T> {
    return new DeleteRequestBuilder<BpItem<T>, T>(
      this.entityApi,
      caDocumentNumberOrEntity instanceof BpItem
        ? caDocumentNumberOrEntity
        : {
            CADocumentNumber: caDocumentNumberOrEntity!,
            CARepetitionItemNumber: caRepetitionItemNumber!,
            CABPItemNumber: cabpItemNumber!,
            CASubItemNumber: caSubItemNumber!
          }
    );
  }
}
