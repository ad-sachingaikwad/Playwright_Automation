class ThankyouPage{

    constructor(page){
        this.page=page;
        this.emailLabel=page.locator(".user__name [type='text']").first();

    }

    async verifyEmail(email){
        return await this.emailLabel.textContent();
    }
}
module.exports={ThankyouPage};