const { $ } = require('@wdio/globals')
const Page = require('./page');

/**
 * sub page containing specific selectors and methods for a specific page
 */
class InventoryPage extends Page {
    /**
     * define selectors using getter methods
     */
    get inventoryContainer() {
        return $('#inventory_container');
    }

    get cartLink() {
        return $('.shopping_cart_link')
    }

    get burgerButton() {
        return $('#react-burger-menu-btn')
    }

    get menu() {
        return $('.bm-menu')
    }

    async openMenu() {
       await  this.burgerButton.click()
    }

    get menuItems() {
        return $$('.bm-item-list .menu-item')
    }

    get logoutButton() {
        return $('#logout_sidebar_link')
    }

    async logout() {
        await this.logoutButton.click()
    }

    get firstAddToCartButton() {
        return $('.btn_inventory')
    }

    async addToCart() {
        await this.firstAddToCartButton.click()
    }

    get firstProductName() {
        return $('.inventory_item_name')
    }

    get cartItemsCount() {
        return $('.shopping_cart_badge')
    }

    async prices() {
        const priceElements = await $$('.inventory_item_price')
        const prices = []

        for (const el of priceElements) {
            const text = await el.getText()
            const number = parseFloat(
                text.replace('$', '')
            )
            prices.push(number)
        }

        return prices
    }

    get sortDropdown() {
        return $('.product_sort_container')
    }

    async names() {
        const nameElements = await $$('.inventory_item_name')
        const names = []

        for (const el of nameElements) {
            names.push(await el.getText())
        }
        return names
    }

    get CartButton() {
        return $('.shopping_cart_link')
    }

    async openCart() {
       await  this.CartButton.click()
    }

    get firstProductPrice() {
        return $('.inventory_item_price')
    }

}

module.exports = new InventoryPage();


