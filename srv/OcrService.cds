using { ocr.db.transaction } from '../db/datamodel';

service OcrService @(path: 'OcrService') {
    entity ocrHeader @(odata.draft.enabled:true) as projection on transaction.ocrHeader;
    entity ocrItems as projection on transaction.ocrItems
    actions{
        action reconcile() returns ocrItems;
    };
};