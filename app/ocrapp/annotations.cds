using OcrService as service from '../../srv/OcrService';

annotate service.ocrHeader with @(

    UI.SelectionFields: [
        INVOICE_ID,
        BP_ID ,
        DATE
    ],

    UI.LineItem: [
        {
            $Type: 'UI.DataField',
            Value: INVOICE_ID
        },{
            $Type: 'UI.DataField',
            Value: BP_ID
        },{
            $Type: 'UI.DataField',
            Value: DATE
        }
    ],

    UI.HeaderInfo : {
        TypeName: 'OCR Detail',
        TypeNamePlural: 'OCR Details',
        Title: {
            Value : INVOICE_ID
        }
    },
    UI.Facets: [
        {
            $Type: 'UI.ReferenceFacet',
            Label: 'Invoice Header Information',
            Target: '@UI.Identification'
        },{
            $Type: 'UI.ReferenceFacet',
            Label: ' Item Details',
            Target: 'Items/@UI.LineItem'
        }
    ],
    UI.Identification: [
        {
            $Type : 'UI.DataField',
            Value: INVOICE_ID
        },{
            $Type: 'UI.DataField',
            Value: BP_ID
        },{
            $Type: 'UI.DataField',
            Value: DATE
        }
    ]


);

annotate service.ocrItems with @(
    UI.LineItem: [
        {
            $Type: 'UI.DataField',
            Value: ITEM_NO
        },{
            $Type: 'UI.DataField',
            Value: BOOKING_REF
        },{
            $Type: 'UI.DataField',
            Value: VALUE_TYPE
        },{
            $Type: 'UI.DataField',
            Value: GROSS_AMOUNT
        },{
            $Type: 'UI.DataField',
            Value: CURRENCY_code
        },{
            $Type: 'UI.DataField',
            Value: estimatedVAT,
            Label: 'Estimated VAT'
        },{
            $Type: 'UI.DataField',
            Value: POSTED,
            Label: 'Posted'
        },{
            $Type : 'UI.DataFieldForAction',
            Action: 'OcrService.reconcile',
            Label: 'Reconcile VAT',
            Inline: false
        },{
            $Type : 'UI.DataFieldForAction',
            Action: 'OcrService.post',
            Label: 'Post VAT',
            Inline: false
        }

    ],
    UI.HeaderInfo:{
        TypeName: 'Invoice Item',
        TypeNamePlural: 'Invoice Items',
        Title: {Value : BOOKING_REF}

    },
    UI.Facets:[
        {
            $Type: 'UI.ReferenceFacet',
            Label: 'Item Details',
            Target: '@UI.Identification'
        }
        //,{
        //    $Type: 'UI.ReferenceFacet',
        //    Label: 'Reconcile',
        //    Target: '@UI.Identification'
        //}
    ],
    UI.Identification:[
        {
            $Type: 'UI.DataField',
            Value: ITEM_NO
        },{
            $Type: 'UI.DataField',
            Value: BOOKING_REF
        },{
            $Type: 'UI.DataField',
            Value: VALUE_TYPE
        },{
            $Type: 'UI.DataField',
            Value: GROSS_AMOUNT
        },{
            $Type: 'UI.DataField',
            Value: NET_AMOUNT
        },{
            $Type: 'UI.DataField',
            Value: TAX_AMOUNT
        },{
            $Type: 'UI.DataField',
            Value: CURRENCY_code
        },{
            $Type: 'UI.DataField',
            Value: estimatedVAT,
            Label: 'Estimated VAT'
        }
    ]
);

