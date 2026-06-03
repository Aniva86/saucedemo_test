const loginPage = require('../pageobjects/login.page')
const inventoryPage = require('../pageobjects/inventory.page')

describe('Login', () => {
    it('should login with valid credentials', async () => {
        
        await loginPage.open()
        await loginPage.clear()
        await loginPage.fillForm('standard_user', 'secret_sauce')
        await expect(
            loginPage.inputPassword
        ).toHaveAttribute('type', 'password')
        await loginPage.login()

        await expect(inventoryPage.inventoryContainer).toBeExisting()
        await expect(inventoryPage.cartLink).toBeExisting()
    })

    it('should show Error message with invalid credentials', async () => {
        
        await loginPage.open()
        await loginPage.clear()
        await loginPage.fillForm('standard_user', 'secret_sauce1')
        await loginPage.login()

        await expect(loginPage.errorXIcon).toBeExisting()
        await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service')
    })

    it('Login with locked out test login', async () => {
        
        await loginPage.open()
        await loginPage.clear()
        await loginPage.fillForm('locked_out_user', 'secret_sauce')
        await loginPage.login()

        await expect(loginPage.errorMessage).toHaveText('Epic sadface: Sorry, this user has been locked out.')
        await expect(loginPage.errorXIcon).toBeExisting()
    })
})