sap.ui.define(['sap/fe/test/ObjectPage'], function(ObjectPage) {
    'use strict';

    var CustomPageDefinitions = {
        actions: {},
        assertions: {}
    };

    return new ObjectPage(
        {
            appId: 'com.atem.zbsppmptaprovadores',
            componentId: 'ZCPM_PT_APROVADORESObjectPage',
            contextPath: '/ZCPM_PT_APROVADORES'
        },
        CustomPageDefinitions
    );
});