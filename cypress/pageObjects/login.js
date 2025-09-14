
const LoginPage = {

    visitSite() {
        cy.visit('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login')
    },

    username() {
        return cy.get('[name="username"]')
    },

    password() {
        return cy.get('[name="password"]')
    },

    login(username,password){
        this.username().type(username)
        this.password().type(password)
    },  

    submit() {

        return cy.get('[type="submit"]')
    },

    profileBtn() {

        return cy.get('.oxd-userdropdown-img')
    },

    logoutBtn() {

        return cy.get(':nth-child(4) > .oxd-userdropdown-link')
    }
}

export default LoginPage