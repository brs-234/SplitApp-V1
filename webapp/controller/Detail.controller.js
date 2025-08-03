sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.brs.splitapp.controller.Detail", {
        onInit() {
                // let oRouter = this.getOwnerComponent().getRouter();
                // let oRoute = oRouter.getRoute('Detail');
                // oRoute.attachPatternMatched(this.onPatternMatched, this);
        },
        onPatternMatched: function(oEvent) {
            // let args = oEvent.getParameters().arguments;
            // let sParams = decodeURIComponent(args.param);
            // this.getView().bindElement(sParams);
        },

    });
});