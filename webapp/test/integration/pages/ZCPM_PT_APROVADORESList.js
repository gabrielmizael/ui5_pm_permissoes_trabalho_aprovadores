sap.ui.define(['sap/fe/test/ListReport'], function(ListReport) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ListReport(
        {
            appId: 'com.atem.zbsppmptaprovadores',
            componentId: 'ZCPM_PT_APROVADORESList',
            contextPath: '/ZCPM_PT_APROVADORES'
        },
        CustomPageDefinitions
    );
});