namespace ocr.db;

using { cuid, managed, temporal, Currency } from '@sap/cds/common';
using { datafields.common } from './commons';

context transaction {

    entity ocrHeader : cuid {
        
        INVOICE_ID : String(50);
        BP_ID : String(50);
        DATE : String(12);
        Items : Composition of many ocrItems on Items.PARENT_KEY = $self;
    }

    entity ocrItems : cuid, common.Amount,  {
        ITEM_NO : Integer;
        BOOKING_REF : String(15);
        VALUE_TYPE : String(50);
        PARENT_KEY : Association to ocrHeader;
    }
}
