sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'travelv4',
            componentId: 'ZVC_BOOKSUPPL_MObjectPage',
            contextPath: '/ZVC_BOOKING_M/_Supplement'
        },
        CustomPageDefinitions
    );
});