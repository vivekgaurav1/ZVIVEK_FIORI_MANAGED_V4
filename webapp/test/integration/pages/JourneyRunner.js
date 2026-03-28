sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"travelv4/test/integration/pages/ZVC_BOOKING_MList",
	"travelv4/test/integration/pages/ZVC_BOOKING_MObjectPage",
	"travelv4/test/integration/pages/ZVC_BOOKSUPPL_MObjectPage"
], function (JourneyRunner, ZVC_BOOKING_MList, ZVC_BOOKING_MObjectPage, ZVC_BOOKSUPPL_MObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('travelv4') + '/test/flp.html#app-preview',
        pages: {
			onTheZVC_BOOKING_MList: ZVC_BOOKING_MList,
			onTheZVC_BOOKING_MObjectPage: ZVC_BOOKING_MObjectPage,
			onTheZVC_BOOKSUPPL_MObjectPage: ZVC_BOOKSUPPL_MObjectPage
        },
        async: true
    });

    return runner;
});

