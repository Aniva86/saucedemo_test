const { $ } = require('@wdio/globals')
const Page = require('./page');

class CheckoutPage extends Page {

    get checkoutForm (){
        return $ ('.checkout_info_container')
    }

    get inputFirstName (){
        return $ ('#first-name')
    }

    get inputSecondName (){
        return $ ('#last-name')                    
    }

    get inputPostalCode (){
        return $ ('#postal-code')
    }

    async fillForm (firstName, secondName, postalCode) {
        await this.inputFirstName.setValue(firstName);
        await this.inputSecondName.setValue(secondName);
        await this.inputPostalCode.setValue(postalCode);
    }

    get continueButton (){
        return $ ('#continue')
    }

    async continueClick (){
      await this.continueButton.click()  
    }

}




module.exports = new CheckoutPage();
