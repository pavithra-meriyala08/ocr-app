using { ocr.db.transaction } from '../db/datamodel';

using { OP_CADOCUMENTMANAGE_0001 as external } from './external/OP_CADOCUMENTMANAGE_0001';


service OcrService @(path: 'OcrService') {
    entity ocrHeader @(odata.draft.enabled:true) as projection on transaction.ocrHeader;
    entity ocrItems as projection on transaction.ocrItems
    actions{
        action reconcile() returns ocrItems;
        action post() returns ocrItems;
    };
    entity DocumentManage as projection on external.DocumentHeader;
};