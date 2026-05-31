const { $ } = require('@wdio/globals')
const Page = require('./page');

class OverviewPage extends Page {
    
    get checkoutSummaryContainer(){
        return $ ('.checkout_summary_container') 
    }

     get firstProductPrice() {
        return $('.inventory_item_price')
    }

    get FinishButton(){
        return $ ('#finish')
    }

    async finishClick (){
        await this.FinishButton.click ()
    }
}

module.exports = new OverviewPage();