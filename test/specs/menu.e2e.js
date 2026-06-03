const loginPage = require('../pageobjects/login.page')
const inventoryPage = require('../pageobjects/inventory.page')

describe('Menu and items', () => {
    it('should open menu with 4 items', async () => {
        
        await loginPage.open()
        await loginPage.clear()
        await loginPage.fillForm('standard_user', 'secret_sauce')
        await loginPage.login()

        await inventoryPage.openMenu()
        await expect(inventoryPage.menu).toBeDisplayed()
        await expect(inventoryPage.menuItems).toBeElementsArrayOfSize(4)
        await inventoryPage.logout()
        await expect(loginPage.inputUsername).toBeExisting()
        await expect(loginPage.inputUsername).toHaveText('')
    })
})