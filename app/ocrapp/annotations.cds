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
            $Type: 'UI.CollectionFacet',
            Label: 'General Information',
            Facets :[
                {
                    Label:'Basic Info',
                    $Type: 'UI.ReferenceFacet',
                    Target: '@UI.Identification'
                },
                {
                    Label:'Reconciliation',
                    $Type: 'UI.ReferenceFacet',
                    Target: '@UI.FieldGroup#Raichu'
                },
                {
                    Label:'Additional Data',
                    $Type: 'UI.ReferenceFacet',
                    Target: '@UI.FieldGroup#Pikachu'
                }
            ]
        }
    ]


);
