sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"ocr/ocrapp/test/integration/pages/ocrHeaderList.gen",
	"ocr/ocrapp/test/integration/pages/ocrHeaderObjectPage.gen",
	"ocr/ocrapp/test/integration/pages/ocrItemsObjectPage.gen"
], function (JourneyRunner, ocrHeaderListGenerated, ocrHeaderObjectPageGenerated, ocrItemsObjectPageGenerated) {
    'use strict';

    const runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('ocr/ocrapp') + '/test/flp.html#app-preview',
        pages: {
			onTheocrHeaderListGenerated: ocrHeaderListGenerated,
			onTheocrHeaderObjectPageGenerated: ocrHeaderObjectPageGenerated,
			onTheocrItemsObjectPageGenerated: ocrItemsObjectPageGenerated
        },
        async: true
    });

    return runner;
});

