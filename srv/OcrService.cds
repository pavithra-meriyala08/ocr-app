using { ocr.db.transaction } from '../db/datamodel';

service OcrService @(path: 'OcrService') {
    entity ocrHeader @(odata.draft.enabled:true) as projection on transaction.ocrHeader;
    entity ocrItems as projection on transaction.ocrItems{
        *,
        virtual estimatedVAT: Decimal(10,2)
    } 
    actions{
        action reconcile() returns ocrItems;
    };
};