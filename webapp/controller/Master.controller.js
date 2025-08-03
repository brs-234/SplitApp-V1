sap.ui.define([
    "sap/ui/core/mvc/Controller"
], (Controller) => {
    "use strict";

    return Controller.extend("com.brs.splitapp.controller.Master", {
        onInit() {
            this.bInital = true;
        },

        // Setting First Product as default on inital load
        onDataReceived: function(oEvent){
            // let oFristItem = oEvent.getParameters().data.results[0]; // If selection mode = None
            if (oFristItem && this.bInital){
                let spiltApp = this.getView().getParent().getParent();
                let detailPage = spiltApp.getDetailPages()[0];
                let oModel = this.getView().getModel();
                let sPath = oModel.createKey('/Products', {ProductID:oFristItem.ProductID})
                detailPage.bindElement(sPath);
                this.bInital = false;
            }   
        },
        onRefreshList: function(){
            let oListBinding = this.getView().byId('list').getBinding('items');
            oListBinding.refresh();
        },
        onNavigation: function(oEvent){
            let oRouter = this.getOwnerComponent().getRouter();
            let oBindingContext = oEvent.getSource().getBindingContext();
            // let oBject = oBindingContext.getObject();
            let sPath = oBindingContext.getPath();
            let spiltApp = this.getView().getParent().getParent();
            let detailPage = spiltApp.getDetailPages()[0];
            detailPage.bindElement({path:sPath});
        }
    });
});