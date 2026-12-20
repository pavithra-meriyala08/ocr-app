namespace ocr.db;

using { cuid, managed, temporal, Currency } from '@sap/cds/common';
using { datafields.common } from './commons';

context transaction {

    entity ocrHeader : cuid {
        
        INVOICE_ID : String(50) @(title:'{i18n>INVOICE_ID}');
        BP_ID : String(50) @(title:'{i18n>BP_ID}');
        DATE : String(12) @(title:'{i18n>DATE}');
        Items : Composition of many ocrItems on Items.PARENT_KEY = $self;
    }

    entity ocrItems : cuid, common.Amount,  {
        ITEM_NO : Integer;
        BOOKING_REF : String(15);
        VALUE_TYPE : String(50);
        PARENT_KEY : Association to ocrHeader;
        ESTIMATED_VAT : common.AmountT;
        POSTED : Boolean;
    }
}
