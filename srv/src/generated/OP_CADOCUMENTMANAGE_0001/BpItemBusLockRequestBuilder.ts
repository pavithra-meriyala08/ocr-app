/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */

import { Moment } from 'moment';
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
import { BpItemBusLock } from './BpItemBusLock';

/**
 * Request builder class for operations supported on the {@link BpItemBusLock} entity.
 */
export class BpItemBusLockRequestBuilder<
  T extends DeSerializers = DefaultDeSerializers
> extends RequestBuilder<BpItemBusLock<T>, T> {
  /**
   * Returns a request builder for querying all `BpItemBusLock` entities.
   * @returns A request builder for creating requests to retrieve all `BpItemBusLock` entities.
   */
  getAll(): GetAllRequestBuilder<BpItemBusLock<T>, T> {
    return new GetAllRequestBuilder<BpItemBusLock<T>, T>(this.entityApi);
  }

  /**
   * Returns a request builder for creating a `BpItemBusLock` entity.
   * @param entity The entity to be created
   * @returns A request builder for creating requests that create an entity of type `BpItemBusLock`.
   */
  create(entity: BpItemBusLock<T>): CreateRequestBuilder<BpItemBusLock<T>, T> {
    return new CreateRequestBuilder<BpItemBusLock<T>, T>(
      this.entityApi,
      entity
    );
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
  getByKey(
    caDocumentNumber: DeserializedType<T, 'Edm.String'>,
    caRepetitionItemNumber: DeserializedType<T, 'Edm.String'>,
    cabpItemNumber: DeserializedType<T, 'Edm.String'>,
    caSubItemNumber: DeserializedType<T, 'Edm.String'>,
    caBusinessProcess: DeserializedType<T, 'Edm.String'>,
    caBusinessLockReason: DeserializedType<T, 'Edm.String'>,
    caBusinessLockValidFrom: DeserializedType<T, 'Edm.Date'>,
    caBusinessLockValidTo: DeserializedType<T, 'Edm.Date'>
  ): GetByKeyRequestBuilder<BpItemBusLock<T>, T> {
    return new GetByKeyRequestBuilder<BpItemBusLock<T>, T>(this.entityApi, {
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
  update(entity: BpItemBusLock<T>): UpdateRequestBuilder<BpItemBusLock<T>, T> {
    return new UpdateRequestBuilder<BpItemBusLock<T>, T>(
      this.entityApi,
      entity
    );
  }

  /**
   * Returns a request builder for deleting an entity of type `BpItemBusLock`.
   * @param caDocumentNumber Key property. See {@link BpItemBusLock.caDocumentNumber}.
   * @param caRepetitionItemNumber Key property. See {@link BpItemBusLock.caRepetitionItemNumber}.
   * @param cabpItemNumber Key property. See {@link BpItemBusLock.cabpItemNumber}.
   * @param caSubItemNumber Key property. See {@link BpItemBusLock.caSubItemNumber}.
   * @param caBusinessProcess Key property. See {@link BpItemBusLock.caBusinessProcess}.
   * @param caBusinessLockReason Key property. See {@link BpItemBusLock.caBusinessLockReason}.
   * @param caBusinessLockValidFrom Key property. See {@link BpItemBusLock.caBusinessLockValidFrom}.
   * @param caBusinessLockValidTo Key property. See {@link BpItemBusLock.caBusinessLockValidTo}.
   * @returns A request builder for creating requests that delete an entity of type `BpItemBusLock`.
   */
  delete(
    caDocumentNumber: string,
    caRepetitionItemNumber: string,
    cabpItemNumber: string,
    caSubItemNumber: string,
    caBusinessProcess: string,
    caBusinessLockReason: string,
    caBusinessLockValidFrom: Moment,
    caBusinessLockValidTo: Moment
  ): DeleteRequestBuilder<BpItemBusLock<T>, T>;
  /**
   * Returns a request builder for deleting an entity of type `BpItemBusLock`.
   * @param entity Pass the entity to be deleted.
   * @returns A request builder for creating requests that delete an entity of type `BpItemBusLock` by taking the entity as a parameter.
   */
  delete(entity: BpItemBusLock<T>): DeleteRequestBuilder<BpItemBusLock<T>, T>;
  delete(
    caDocumentNumberOrEntity: any,
    caRepetitionItemNumber?: string,
    cabpItemNumber?: string,
    caSubItemNumber?: string,
    caBusinessProcess?: string,
    caBusinessLockReason?: string,
    caBusinessLockValidFrom?: Moment,
    caBusinessLockValidTo?: Moment
  ): DeleteRequestBuilder<BpItemBusLock<T>, T> {
    return new DeleteRequestBuilder<BpItemBusLock<T>, T>(
      this.entityApi,
      caDocumentNumberOrEntity instanceof BpItemBusLock
        ? caDocumentNumberOrEntity
        : {
            CADocumentNumber: caDocumentNumberOrEntity!,
            CARepetitionItemNumber: caRepetitionItemNumber!,
            CABPItemNumber: cabpItemNumber!,
            CASubItemNumber: caSubItemNumber!,
            CABusinessProcess: caBusinessProcess!,
            CABusinessLockReason: caBusinessLockReason!,
            CABusinessLockValidFrom: caBusinessLockValidFrom!,
            CABusinessLockValidTo: caBusinessLockValidTo!
          }
    );
  }
}
