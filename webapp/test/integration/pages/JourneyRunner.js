sap.ui.define([
    "sap/fe/test/JourneyRunner",
	"com/atem/zbsppmptaprovadores/test/integration/pages/ZCPM_PT_APROVADORESList",
	"com/atem/zbsppmptaprovadores/test/integration/pages/ZCPM_PT_APROVADORESObjectPage"
], function (JourneyRunner, ZCPM_PT_APROVADORESList, ZCPM_PT_APROVADORESObjectPage) {
    'use strict';

    var runner = new JourneyRunner({
        launchUrl: sap.ui.require.toUrl('com/atem/zbsppmptaprovadores') + '/test/flp.html#app-preview',
        pages: {
			onTheZCPM_PT_APROVADORESList: ZCPM_PT_APROVADORESList,
			onTheZCPM_PT_APROVADORESObjectPage: ZCPM_PT_APROVADORESObjectPage
        },
        async: true
    });

    return runner;
});

