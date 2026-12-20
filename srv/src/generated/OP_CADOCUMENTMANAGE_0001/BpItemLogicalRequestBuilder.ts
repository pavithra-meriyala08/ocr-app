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
import { BpItemLogical } from './BpItemLogical';

/**
 * Request builder class for operations supported on the {@link BpItemLogical} entity.
 */
export class BpItemLogicalRequestBuilder<
  T extends DeSerializers = DefaultDeSerializers
> extends RequestBuilder<BpItemLogical<T>, T> {
  /**
   * Returns a request builder for querying all `BpItemLogical` entities.
   * @returns A request builder for creating requests to retrieve all `BpItemLogical` entities.
   */
  getAll(): GetAllRequestBuilder<BpItemLogical<T>, T> {
    return new GetAllRequestBuilder<BpItemLogical<T>, T>(this.entityApi);
  }

  /**
   * Returns a request builder for creating a `BpItemLogical` entity.
   * @param entity The entity to be created
   * @returns A request builder for creating requests that create an entity of type `BpItemLogical`.
   */
  create(entity: BpItemLogical<T>): CreateRequestBuilder<BpItemLogical<T>, T> {
    return new CreateRequestBuilder<BpItemLogical<T>, T>(
      this.entityApi,
      entity
    );
  }

  /**
   * Returns a request builder for retrieving one `BpItemLogical` entity based on its keys.
   * @param caDocumentNumber Key property. See {@link BpItemLogical.caDocumentNumber}.
   * @param caRepetitionItemNumber Key property. See {@link BpItemLogical.caRepetitionItemNumber}.
   * @param cabpItemNumber Key property. See {@link BpItemLogical.cabpItemNumber}.
   * @param caSubItemNumber Key property. See {@link BpItemLogical.caSubItemNumber}.
   * @returns A request builder for creating requests to retrieve one `BpItemLogical` entity based on its keys.
   */
  getByKey(
    caDocumentNumber: DeserializedType<T, 'Edm.String'>,
    caRepetitionItemNumber: DeserializedType<T, 'Edm.String'>,
    cabpItemNumber: DeserializedType<T, 'Edm.String'>,
    caSubItemNumber: DeserializedType<T, 'Edm.String'>
  ): GetByKeyRequestBuilder<BpItemLogical<T>, T> {
    return new GetByKeyRequestBuilder<BpItemLogical<T>, T>(this.entityApi, {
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
  update(entity: BpItemLogical<T>): UpdateRequestBuilder<BpItemLogical<T>, T> {
    return new UpdateRequestBuilder<BpItemLogical<T>, T>(
      this.entityApi,
      entity
    );
  }

  /**
   * Returns a request builder for deleting an entity of type `BpItemLogical`.
   * @param caDocumentNumber Key property. See {@link BpItemLogical.caDocumentNumber}.
   * @param caRepetitionItemNumber Key property. See {@link BpItemLogical.caRepetitionItemNumber}.
   * @param cabpItemNumber Key property. See {@link BpItemLogical.cabpItemNumber}.
   * @param caSubItemNumber Key property. See {@link BpItemLogical.caSubItemNumber}.
   * @returns A request builder for creating requests that delete an entity of type `BpItemLogical`.
   */
  delete(
    caDocumentNumber: string,
    caRepetitionItemNumber: string,
    cabpItemNumber: string,
    caSubItemNumber: string
  ): DeleteRequestBuilder<BpItemLogical<T>, T>;
  /**
   * Returns a request builder for deleting an entity of type `BpItemLogical`.
   * @param entity Pass the entity to be deleted.
   * @returns A request builder for creating requests that delete an entity of type `BpItemLogical` by taking the entity as a parameter.
   */
  delete(entity: BpItemLogical<T>): DeleteRequestBuilder<BpItemLogical<T>, T>;
  delete(
    caDocumentNumberOrEntity: any,
    caRepetitionItemNumber?: string,
    cabpItemNumber?: string,
    caSubItemNumber?: string
  ): DeleteRequestBuilder<BpItemLogical<T>, T> {
    return new DeleteRequestBuilder<BpItemLogical<T>, T>(
      this.entityApi,
      caDocumentNumberOrEntity instanceof BpItemLogical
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
