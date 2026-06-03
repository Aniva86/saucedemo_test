const loginPage = require('../pageobjects/login.page')
const footerComponent = require('../pageobjects/components/footer.component')

describe('Social media', () => {
    it('should open social media links', async () => {
        await loginPage.open()
        await loginPage.fillForm('standard_user', 'secret_sauce')
        await loginPage.login()
        await footerComponent.verifySocialLink(
            footerComponent.facebookIcon,
            'https://www.facebook.com/saucelabs'
        )
        await footerComponent.verifySocialLink(
            footerComponent.linkedinIcon,
            'https://www.linkedin.com/company/sauce-labs/'
        )
        //Посилання на твітер, який перейменований на Х
        await footerComponent.verifySocialLink(
            footerComponent.twitterIcon,
            'https://x.com/saucelabs'
        )
    })
})


