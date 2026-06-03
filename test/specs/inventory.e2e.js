const loginPage = require('../pageobjects/login.page')
const inventoryPage = require('../pageobjects/inventory.page')

describe('inventory', () => {
    it('add item to the cart', async () => {
              
        await loginPage.open()
        await loginPage.clear()

        await loginPage.fillForm('standard_user', 'secret_sauce')
        await loginPage.login()

        await inventoryPage.addToCart()
        await expect(inventoryPage.cartItemsCount).toHaveText('1')

        await inventoryPage.openMenu()
        await expect(inventoryPage.menu).toBeDisplayed()
        await expect(inventoryPage.menuItems).toBeElementsArrayOfSize(4)

        await inventoryPage.logout()

        await expect(loginPage.inputUsername).toBeExisting()
        await expect(loginPage.inputUsername).toHaveText('')
        await expect(loginPage.inputPassword).toHaveText('')

        await loginPage.fillForm('standard_user', 'secret_sauce')
        await loginPage.login()

        await expect(inventoryPage.inventoryContainer).toBeExisting()
        await expect(inventoryPage.cartLink).toBeExisting()

        await expect(inventoryPage.cartItemsCount).toHaveText('1')
    })

    const sortingTests = [
    {
        name: 'Price (low to high)',
        getter: () => inventoryPage.prices(),
        sortFn: (a, b) => a - b,
    },
    {
        name: 'Price (high to low)',
        getter: () => inventoryPage.prices(),
        sortFn: (a, b) => b - a,
    },
    {
        name: 'Name (A to Z)',
        getter: () => inventoryPage.names(),
        sortFn: (a, b) => a.localeCompare(b),
    },
    {
        name: 'Name (Z to A)',
        getter: () => inventoryPage.names(),
        sortFn: (a, b) => b.localeCompare(a),
    },
];

sortingTests.forEach(({ name, getter, sortFn }) => {
    it(`${name} sorting should work as expected`, async () => {
        await loginPage.open();
        await loginPage.clear();

        await loginPage.fillForm('standard_user', 'secret_sauce');
        await loginPage.login();

        await inventoryPage.sortDropdown.selectByVisibleText(name);

        const values = await getter();
        const expected = [...values].sort(sortFn);

        await expect(values).toEqual(expected);
    });
});
})
