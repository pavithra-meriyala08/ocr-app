/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */
import { ODataBatchRequestBuilder, BatchChangeSet } from '@sap-cloud-sdk/odata-v4';
import { transformVariadicArgumentToArray } from '@sap-cloud-sdk/util';
export function batch(first, ...rest) {
    return new ODataBatchRequestBuilder(defaultOpCadocumentmanage0001Path, transformVariadicArgumentToArray(first, rest));
}
export function changeset(first, ...rest) {
    return new BatchChangeSet(transformVariadicArgumentToArray(first, rest));
}
export const defaultOpCadocumentmanage0001Path = '/';
//# sourceMappingURL=BatchRequest.js.map