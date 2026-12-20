/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */

import {
  CreateRequestBuilder,
  DeleteRequestBuilder,
  DeSerializers,
  GetAllRequestBuilder,
  GetByKeyRequestBuilder,
  ODataBatchRequestBuilder,
  UpdateRequestBuilder,
  BatchChangeSet
} from '@sap-cloud-sdk/odata-v4';
import { transformVariadicArgumentToArray } from '@sap-cloud-sdk/util';
import {
  BpItem,
  BpItemBusLock,
  BpItemLogical,
  DocumentHeader,
  GlItem
} from './index';

/**
 * Batch builder for operations supported on the Op Cadocumentmanage 0001.
 * @param requests The requests of the batch.
 * @returns A request builder for batch.
 */
export function batch<DeSerializersT extends DeSerializers>(
  ...requests: Array<
    | ReadOpCadocumentmanage0001RequestBuilder<DeSerializersT>
    | BatchChangeSet<DeSerializersT>
  >
): ODataBatchRequestBuilder<DeSerializersT>;
export function batch<DeSerializersT extends DeSerializers>(
  requests: Array<
    | ReadOpCadocumentmanage0001RequestBuilder<DeSerializersT>
    | BatchChangeSet<DeSerializersT>
  >
): ODataBatchRequestBuilder<DeSerializersT>;
export function batch<DeSerializersT extends DeSerializers>(
  first:
    | undefined
    | ReadOpCadocumentmanage0001RequestBuilder<DeSerializersT>
    | BatchChangeSet<DeSerializersT>
    | Array<
        | ReadOpCadocumentmanage0001RequestBuilder<DeSerializersT>
        | BatchChangeSet<DeSerializersT>
      >,
  ...rest: Array<
    | ReadOpCadocumentmanage0001RequestBuilder<DeSerializersT>
    | BatchChangeSet<DeSerializersT>
  >
): ODataBatchRequestBuilder<DeSerializersT> {
  return new ODataBatchRequestBuilder(
    defaultOpCadocumentmanage0001Path,
    transformVariadicArgumentToArray(first, rest)
  );
}

/**
 * Change set constructor consists of write operations supported on the Op Cadocumentmanage 0001.
 * @param requests The requests of the change set.
 * @returns A change set for batch.
 */
export function changeset<DeSerializersT extends DeSerializers>(
  ...requests: Array<WriteOpCadocumentmanage0001RequestBuilder<DeSerializersT>>
): BatchChangeSet<DeSerializersT>;
export function changeset<DeSerializersT extends DeSerializers>(
  requests: Array<WriteOpCadocumentmanage0001RequestBuilder<DeSerializersT>>
): BatchChangeSet<DeSerializersT>;
export function changeset<DeSerializersT extends DeSerializers>(
  first:
    | undefined
    | WriteOpCadocumentmanage0001RequestBuilder<DeSerializersT>
    | Array<WriteOpCadocumentmanage0001RequestBuilder<DeSerializersT>>,
  ...rest: Array<WriteOpCadocumentmanage0001RequestBuilder<DeSerializersT>>
): BatchChangeSet<DeSerializersT> {
  return new BatchChangeSet(transformVariadicArgumentToArray(first, rest));
}

export const defaultOpCadocumentmanage0001Path = '/';
export type ReadOpCadocumentmanage0001RequestBuilder<
  DeSerializersT extends DeSerializers
> =
  | GetAllRequestBuilder<BpItem<DeSerializersT>, DeSerializersT>
  | GetAllRequestBuilder<BpItemBusLock<DeSerializersT>, DeSerializersT>
  | GetAllRequestBuilder<BpItemLogical<DeSerializersT>, DeSerializersT>
  | GetAllRequestBuilder<DocumentHeader<DeSerializersT>, DeSerializersT>
  | GetAllRequestBuilder<GlItem<DeSerializersT>, DeSerializersT>
  | GetByKeyRequestBuilder<BpItem<DeSerializersT>, DeSerializersT>
  | GetByKeyRequestBuilder<BpItemBusLock<DeSerializersT>, DeSerializersT>
  | GetByKeyRequestBuilder<BpItemLogical<DeSerializersT>, DeSerializersT>
  | GetByKeyRequestBuilder<DocumentHeader<DeSerializersT>, DeSerializersT>
  | GetByKeyRequestBuilder<GlItem<DeSerializersT>, DeSerializersT>;
export type WriteOpCadocumentmanage0001RequestBuilder<
  DeSerializersT extends DeSerializers
> =
  | CreateRequestBuilder<BpItem<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<BpItem<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<BpItem<DeSerializersT>, DeSerializersT>
  | CreateRequestBuilder<BpItemBusLock<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<BpItemBusLock<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<BpItemBusLock<DeSerializersT>, DeSerializersT>
  | CreateRequestBuilder<BpItemLogical<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<BpItemLogical<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<BpItemLogical<DeSerializersT>, DeSerializersT>
  | CreateRequestBuilder<DocumentHeader<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<DocumentHeader<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<DocumentHeader<DeSerializersT>, DeSerializersT>
  | CreateRequestBuilder<GlItem<DeSerializersT>, DeSerializersT>
  | UpdateRequestBuilder<GlItem<DeSerializersT>, DeSerializersT>
  | DeleteRequestBuilder<GlItem<DeSerializersT>, DeSerializersT>;
