
const Page = require('./page');

class CartPage extends Page {

    get checkoutButton() {
        return $('#checkout')
    }

    async checkoutClick() {
        await this.checkoutButton.click()
    }

    get firstProductName() {
        return this.firstProductNameElement.getText()
    }

    get firstProductNameElement(){
        return $('.inventory_item_name')
    }
}

module.exports = new CartPage();