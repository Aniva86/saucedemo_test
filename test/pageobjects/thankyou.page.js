const {$} = require('@wdio/globals')
const Page = require('./page');

class ThankYouPage extends Page {

    get ThankyouText() {
        return $('.complete-header')
    }

    get BackButton() {
        return $('#back-to-products')
    }

    async backButtonClick() {
        await this.BackButton.click()
    }
}

module.exports = new ThankYouPage();