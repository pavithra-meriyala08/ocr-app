/*
 * Copyright (c) 2026 SAP SE or an SAP affiliate company. All rights reserved.
 *
 * This is a generated file powered by the SAP Cloud SDK for JavaScript.
 */

import { BpItemApi } from './BpItemApi';
import { BpItemBusLockApi } from './BpItemBusLockApi';
import { BpItemLogicalApi } from './BpItemLogicalApi';
import { DocumentHeaderApi } from './DocumentHeaderApi';
import { GlItemApi } from './GlItemApi';
import BigNumber from 'bignumber.js';
import { Moment, Duration } from 'moment';
import {
  defaultDeSerializers,
  DeSerializers,
  DefaultDeSerializers,
  mergeDefaultDeSerializersWith,
  Time
} from '@sap-cloud-sdk/odata-v4';
import { batch, changeset } from './BatchRequest';

export function opCadocumentmanage0001<
  BinaryT = string,
  BooleanT = boolean,
  ByteT = number,
  DecimalT = BigNumber,
  DoubleT = number,
  FloatT = number,
  Int16T = number,
  Int32T = number,
  Int64T = BigNumber,
  GuidT = string,
  SByteT = number,
  SingleT = number,
  StringT = string,
  AnyT = any,
  DateTimeOffsetT = Moment,
  DateT = Moment,
  DurationT = Duration,
  TimeOfDayT = Time,
  EnumT = any
>(
  deSerializers: Partial<
    DeSerializers<
      BinaryT,
      BooleanT,
      ByteT,
      DecimalT,
      DoubleT,
      FloatT,
      Int16T,
      Int32T,
      Int64T,
      GuidT,
      SByteT,
      SingleT,
      StringT,
      AnyT,
      DateTimeOffsetT,
      DateT,
      DurationT,
      TimeOfDayT,
      EnumT
    >
  > = defaultDeSerializers as any
): OpCadocumentmanage0001<
  DeSerializers<
    BinaryT,
    BooleanT,
    ByteT,
    DecimalT,
    DoubleT,
    FloatT,
    Int16T,
    Int32T,
    Int64T,
    GuidT,
    SByteT,
    SingleT,
    StringT,
    AnyT,
    DateTimeOffsetT,
    DateT,
    DurationT,
    TimeOfDayT,
    EnumT
  >
> {
  return new OpCadocumentmanage0001(
    mergeDefaultDeSerializersWith(deSerializers)
  );
}
class OpCadocumentmanage0001<
  DeSerializersT extends DeSerializers = DefaultDeSerializers
> {
  private apis: Record<string, any> = {};
  private deSerializers: DeSerializersT;

  constructor(deSerializers: DeSerializersT) {
    this.deSerializers = deSerializers;
  }

  private initApi(key: string, entityApi: any): any {
    if (!this.apis[key]) {
      this.apis[key] = entityApi._privateFactory(this.deSerializers);
    }
    return this.apis[key];
  }

  get bpItemApi(): BpItemApi<DeSerializersT> {
    const api = this.initApi('bpItemApi', BpItemApi);
    const linkedApis = [
      this.initApi('bpItemBusLockApi', BpItemBusLockApi),
      this.initApi('documentHeaderApi', DocumentHeaderApi)
    ];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get bpItemBusLockApi(): BpItemBusLockApi<DeSerializersT> {
    const api = this.initApi('bpItemBusLockApi', BpItemBusLockApi);
    const linkedApis = [
      this.initApi('bpItemApi', BpItemApi),
      this.initApi('documentHeaderApi', DocumentHeaderApi)
    ];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get bpItemLogicalApi(): BpItemLogicalApi<DeSerializersT> {
    const api = this.initApi('bpItemLogicalApi', BpItemLogicalApi);
    const linkedApis = [this.initApi('documentHeaderApi', DocumentHeaderApi)];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get documentHeaderApi(): DocumentHeaderApi<DeSerializersT> {
    const api = this.initApi('documentHeaderApi', DocumentHeaderApi);
    const linkedApis = [
      this.initApi('bpItemApi', BpItemApi),
      this.initApi('glItemApi', GlItemApi)
    ];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get glItemApi(): GlItemApi<DeSerializersT> {
    const api = this.initApi('glItemApi', GlItemApi);
    const linkedApis = [this.initApi('documentHeaderApi', DocumentHeaderApi)];
    api._addNavigationProperties(linkedApis);
    return api;
  }

  get batch(): typeof batch {
    return batch;
  }

  get changeset(): typeof changeset {
    return changeset;
  }
}
