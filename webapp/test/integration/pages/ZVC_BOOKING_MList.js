sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'travelv4',
            componentId: 'ZVC_BOOKING_MList',
            contextPath: '/ZVC_BOOKING_M'
        },
        CustomPageDefinitions
    );
});