const { $ } = require('@wdio/globals')
const Page = require('./page');

class CartPage extends Page {
 
    get checkoutButton() {
        return $('#checkout')
    }
 
    async checkoutClick (){
        await this.checkoutButton.click()
    }
 
    get firstProductName() {
        return $ ('.inventory_item_name')
    } 
}
module.exports = new CartPage();