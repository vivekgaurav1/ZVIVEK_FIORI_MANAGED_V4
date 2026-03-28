sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheZVC_BOOKING_MList.iSeeThisPage();
            Then.onTheZVC_BOOKING_MList.onFilterBar().iCheckFilterField("Booking Number");
            Then.onTheZVC_BOOKING_MList.onFilterBar().iCheckFilterField("Customer ID");
            Then.onTheZVC_BOOKING_MList.onTable().iCheckColumns(9, {"BookingId":{"header":"Booking"},"BookingDate":{"header":"Booking Date"},"CustomerId":{"header":"Customer ID"},"CarrierId":{"header":"Airline ID"},"ConnectionId":{"header":"Flight Number"},"FlightDate":{"header":"Flight Date"},"FlightPrice":{"header":"Flight Price"},"BookingStatus":{"header":"Booking Status"},"LastChangedAt":{"header":"Last Change At"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheZVC_BOOKING_MList.onFilterBar().iExecuteSearch();
            
            Then.onTheZVC_BOOKING_MList.onTable().iCheckRows();

            When.onTheZVC_BOOKING_MList.onTable().iPressRow(0);
            Then.onTheZVC_BOOKING_MObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});