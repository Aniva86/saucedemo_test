const loginPage = require('../pageobjects/login.page')
const inventoryPage = require('../pageobjects/inventory.page')
const cartPage = require('../pageobjects/cart.page')
const checkoutPage = require('../pageobjects/checkout.page')
const overviewPage = require('../pageobjects/overview.page')
const thankYouPage = require('../pageobjects/thankyou.page')

describe('Checkout', () => {
    it('checkout', async () => {
        await loginPage.open()
        await loginPage.clear()
        await loginPage.fillForm('standard_user', 'secret_sauce')
        await loginPage.login()

        await expect(inventoryPage.inventoryContainer).toBeExisting()
        await inventoryPage.addToCart()

        await expect(inventoryPage.cartItemsCount).toBeExisting()
        await expect(inventoryPage.cartItemsCount).toHaveText('1')

        const addedProductName = await inventoryPage.firstProductName
        const addedProductPrice = await inventoryPage.firstProductPrice

        await inventoryPage.openCart()

        await expect(cartPage.checkoutButton).toBeExisting()

        const cartProductName = await cartPage.firstProductName
        expect(cartProductName).toEqual(addedProductName)

        await cartPage.checkoutClick()

        await expect(checkoutPage.checkoutForm).toBeDisplayed()

        await checkoutPage.fillForm('1', '2', '3')

        await expect(checkoutPage.inputFirstName).toHaveValue('1')
        await expect(checkoutPage.inputSecondName).toHaveValue('2')
        await expect(checkoutPage.inputPostalCode).toHaveValue('3')

        await checkoutPage.continueClick()

        await expect(overviewPage.checkoutSummaryContainer).toBeExisting()

        const overviewPrice = await overviewPage.firstProductPrice
        expect(overviewPrice).toEqual(addedProductPrice)

        await overviewPage.finishClick()

        await expect(thankYouPage.ThankyouText)
            .toHaveText('Thank you for your order!')

        await thankYouPage.backButtonClick()

        await expect(inventoryPage.inventoryContainer).toBeExisting()
        await expect(inventoryPage.cartItemsCount).not.toBeDisplayed()
    })
})

describe('Empty cart', () => {
    it('error message when checkout with no products', async () => {
       
        await loginPage.open()
        await loginPage.clear()
        await loginPage.fillForm('standard_user', 'secret_sauce')
        await loginPage.login()
        await inventoryPage.openCart()
        await expect(cartPage.firstProductNameElement).not.toBeExisting()
        // Не вийшло перевірити бо при мануальному тестуванні юзер перекидається на сторінку Чекауту.
    })
})