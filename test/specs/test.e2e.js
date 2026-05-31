const { expect } = require('@wdio/globals')
const LoginPage = require('../pageobjects/login.page')
const InventoryPage = require('../pageobjects/inventory.page')
const loginPage = require('../pageobjects/login.page')
const FooterComponent = require('../pageobjects/components/footer.component')
const CartPage = require('../pageobjects/cart.page')
const cartPage = require('../pageobjects/cart.page')
const CheckoutPage = require('../pageobjects/checkout.page')
const OverviewPage = require('../pageobjects/overview.page')
const ThankYouPage = require('../pageobjects/thankyou.page')

describe('Valid Login', () => {
    it('should login with valid credentials', async () => {
        await browser.reloadSession()
        await LoginPage.open()

        await LoginPage.fillForm('standard_user', 'secret_sauce')
        await expect(
            LoginPage.inputPassword
        ).toHaveAttribute('type', 'password')
        await LoginPage.login()

        await expect(InventoryPage.inventoryContainer).toBeExisting()
        await expect(InventoryPage.cartLink).toBeExisting()
    })
})

describe('InValid Login', () => {
    it('should show Error message with invalid credentials', async () => {
        await browser.reloadSession()
        await LoginPage.open()

        await LoginPage.fillForm('standard_user', 'secret_sauce1')
        await LoginPage.login()

        await expect(LoginPage.errorXIcon).toBeExisting()
        await expect(LoginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service')
    })
})

describe('Locked Login', () => {
    it('Login with locked out test login', async () => {
        await browser.reloadSession()
        await LoginPage.open()

        await LoginPage.fillForm('locked_out_user', 'secret_sauce')
        await LoginPage.login()

        await expect(LoginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.')
        await expect(LoginPage.errorXIcon).toBeExisting()
    })
})

describe('Menu and items', () => {
    it('should open menu with 4 items', async () => {
        await browser.reloadSession()
        await LoginPage.open()

        await LoginPage.fillForm('standard_user', 'secret_sauce')
        await LoginPage.login()

        await InventoryPage.openMenu()
        await expect(InventoryPage.menu).toBeDisplayed()
        await expect(InventoryPage.menuItems).toBeElementsArrayOfSize(4)
        await InventoryPage.logout()
        await expect(loginPage.inputUsername).toBeExisting()
        await expect(loginPage.inputUsername).toHaveText('')
    })
})

describe('Add to cart', () => {
    it('add item to the cart', async () => {
        await browser.execute(() => {
            localStorage.clear();
            sessionStorage.clear();
        });
        await browser.reloadSession()
        await LoginPage.open()

        await LoginPage.fillForm('standard_user', 'secret_sauce')
        await LoginPage.login()

        await InventoryPage.addToCart()
        await expect(InventoryPage.cartItemsCount).toHaveText('1')

        await InventoryPage.openMenu()
        await expect(InventoryPage.menu).toBeDisplayed()
        await expect(InventoryPage.menuItems).toBeElementsArrayOfSize(4)

        await InventoryPage.logout()

        await expect(loginPage.inputUsername).toBeExisting()
        await expect(loginPage.inputUsername).toHaveText('')
        await expect(loginPage.inputPassword).toHaveText('')

        await LoginPage.fillForm('standard_user', 'secret_sauce')
        await LoginPage.login()

        await expect(InventoryPage.inventoryContainer).toBeExisting()
        await expect(InventoryPage.cartLink).toBeExisting()

        await expect(InventoryPage.cartItemsCount).toHaveText('1')
    })
})

describe('price sorting', () => {
    it(' price sorting options should working as expected', async () => {
        await browser.reloadSession()
        await LoginPage.open()

        await LoginPage.fillForm('standard_user', 'secret_sauce')
        await LoginPage.login()

        await InventoryPage.sortDropdown.selectByVisibleText('Price (low to high)')
        let prices = await InventoryPage.prices()
        let sortedPrices = [...prices]
            .sort((a, b) => a - b)

        await expect(prices)
            .toEqual(sortedPrices)

        await InventoryPage.sortDropdown.selectByVisibleText('Price (high to low)')
        prices = await InventoryPage.prices()
        sortedPrices = [...prices]
            .sort((a, b) => b - a)

        await expect(prices)
            .toEqual(sortedPrices)

    })
})

describe('title sorting', () => {
    it(' title sorting options should working as expected', async () => {
        await browser.reloadSession()
        await LoginPage.open()

        await LoginPage.fillForm('standard_user', 'secret_sauce')
        await LoginPage.login()

        await InventoryPage.sortDropdown.selectByVisibleText('Name (A to Z)')
        let names = await InventoryPage.names()
        let sortedNames = [...names]
            .sort((a, b) => a.localeCompare(b))

        await expect(names)
            .toEqual(sortedNames)

        await InventoryPage.sortDropdown.selectByVisibleText('Name (Z to A)')
        names = await InventoryPage.names()
        sortedNames = [...names]
            .sort((a, b) => b.localeCompare(a))

        await expect(names)
            .toEqual(sortedNames)

    })
})

describe('Social media', () => {
    it('should open social media links', async () => {
        await browser.reloadSession()
        await LoginPage.open()
        await LoginPage.fillForm('standard_user', 'secret_sauce')
        await LoginPage.login()
        await FooterComponent.verifySocialLink(
            FooterComponent.facebookIcon,
            'https://www.facebook.com/saucelabs'
        )
        await FooterComponent.verifySocialLink(
            FooterComponent.linkedinIcon,
            'https://www.linkedin.com/company/sauce-labs/'
        )
        //Посилання на твітер, який перейменований на Х
        await FooterComponent.verifySocialLink(
            FooterComponent.twitterIcon,
            'https://x.com/saucelabs'
        )
    })
})

describe('Checkout', () => {
    it('checkout', async () => {
        await browser.execute(() => {
            localStorage.clear();
            sessionStorage.clear();
        });

        await LoginPage.open()
        await LoginPage.fillForm('standard_user', 'secret_sauce')
        await LoginPage.login()

        await expect(InventoryPage.inventoryContainer).toBeExisting()
        await InventoryPage.addToCart()

        await expect(InventoryPage.cartItemsCount).toBeExisting()
        await expect(InventoryPage.cartItemsCount).toHaveText('1')

        const addedProductName = await InventoryPage.firstProductName.getText()
        const addedProductPrice = await InventoryPage.firstProductPrice.getText()

        await InventoryPage.openCart()

        await expect(CartPage.checkoutButton).toBeExisting()

        const cartProductName = await CartPage.firstProductName.getText()
        expect(cartProductName).toEqual(addedProductName)

        await CartPage.checkoutClick()

        await expect(CheckoutPage.checkoutForm).toBeDisplayed()

        await CheckoutPage.fillForm('1', '2', '3')

        await expect(CheckoutPage.inputFirstName).toHaveValue('1')
        await expect(CheckoutPage.inputSecondName).toHaveValue('2')
        await expect(CheckoutPage.inputPostalCode).toHaveValue('3')

        await CheckoutPage.continueClick()

        await expect(OverviewPage.checkoutSummaryContainer).toBeExisting()

        const overviewPrice = await OverviewPage.firstProductPrice.getText()
        expect(overviewPrice).toEqual(addedProductPrice)

        await OverviewPage.finishClick()

        await expect(ThankYouPage.ThankyouText)
            .toHaveText('Thank you for your order!')

        await ThankYouPage.backButtonClick()

        await expect(InventoryPage.inventoryContainer).toBeExisting()
        await expect(InventoryPage.cartItemsCount).not.toBeDisplayed()
    })
})

describe('Empty cart', () => {
    it('error message when checkout with no products', async () => {
        await browser.execute(() => {
            localStorage.clear();
            sessionStorage.clear();
        });

        await LoginPage.open()

        await LoginPage.fillForm('standard_user', 'secret_sauce')
        await LoginPage.login()
        await InventoryPage.openCart()
        await expect(cartPage.firstProductName).not.toBeExisting()
        // Не вийшло перевірити бо при мануальному тестуванні юзер перекидається на сторінку Чекауту.
    })
})