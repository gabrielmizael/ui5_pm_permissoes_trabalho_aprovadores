sap.ui.define([
    "sap/ui/test/opaQunit",
    "./pages/JourneyRunner"
], function (opaTest, runner) {
    "use strict";

    function journey() {
        QUnit.module("First journey");

        opaTest("Start application", function (Given, When, Then) {
            Given.iStartMyApp();

            Then.onTheZCPM_PT_APROVADORESList.iSeeThisPage();
            Then.onTheZCPM_PT_APROVADORESList.onTable().iCheckColumns(4, {"Contador":{"header":"UUID"},"Status":{"header":"Status"},"Usuario":{"header":"User Name"},"Nivel":{"header":"Nivel"}});

        });


        opaTest("Navigate to ObjectPage", function (Given, When, Then) {
            // Note: this test will fail if the ListReport page doesn't show any data
            
            When.onTheZCPM_PT_APROVADORESList.onFilterBar().iExecuteSearch();
            
            Then.onTheZCPM_PT_APROVADORESList.onTable().iCheckRows();

            When.onTheZCPM_PT_APROVADORESList.onTable().iPressRow(0);
            Then.onTheZCPM_PT_APROVADORESObjectPage.iSeeThisPage();

        });

        opaTest("Teardown", function (Given, When, Then) { 
            // Cleanup
            Given.iTearDownMyApp();
        });
    }

    runner.run([journey]);
});