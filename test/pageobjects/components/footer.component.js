const { $ } = require('@wdio/globals')

class FooterComponent {
    get twitterIcon() {
        return $('.social_twitter a');
    }

    get facebookIcon() {
        return $('.social_facebook a');
    }

    get linkedinIcon() {
        return $('.social_linkedin a');
    }

    async verifySocialLink(element, expectedUrlPart) {
        const mainWindow = await browser.getWindowHandle();
        const windowsBefore = await browser.getWindowHandles();

        await element.click();

        await browser.waitUntil(
            async () => {
                const windowsAfter = await browser.getWindowHandles();
                return windowsAfter.length > windowsBefore.length;
            },
            {
                timeout: 5000,
                timeoutMsg: 'New tab was not opened'
            }
        );

        const windowsAfter = await browser.getWindowHandles();
        const newWindow = windowsAfter.find(
            handle => !windowsBefore.includes(handle)
        );

        await browser.switchToWindow(newWindow);

        await expect(browser).toHaveUrl(
            expect.stringContaining(expectedUrlPart)
        );

        await browser.closeWindow();
        await browser.switchToWindow(mainWindow);
    }
}

module.exports = new FooterComponent();