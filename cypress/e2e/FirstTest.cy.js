describe('OrangeHRM Login Assertions Demo', () => {
    const baseUrl = 'https://opensource-demo.orangehrmlive.com/';

    beforeEach(() => {
        cy.visit(baseUrl);
    });

    it('Implicit assertions using CSS selectors on Login page', () => {
        // URL and title checks
        cy.url().should('contain', 'orangehrmlive.com');
        cy.title().should('contain', 'Orange');

        // Username field (CSS)
        cy.get('input[name=\"username\"]')
            .should('be.visible')
            .and('have.attr', 'placeholder', 'Username');

        // Password field (CSS)
        cy.get('input[name=\"password\"]')
            .should('be.visible')
            .and('have.attr', 'type', 'password');

        // Login button (CSS)
        cy.get('button[type=\"submit\"]')
            .should('be.visible')
            .and('contain', 'Login');
    });

    it('Implicit assertions using XPath on Login page', () => {
        // Username field (XPath)
        cy.xpath('//input[@name=\"username\"]')
            .should('be.visible')
            .and('have.attr', 'placeholder', 'Username');

        // Password field (XPath)
        cy.xpath('//input[@name=\"password\"]')
            .should('be.visible')
            .and('have.attr', 'type', 'password');

        // Login button (XPath)
        cy.xpath('//button[@type=\"submit\"]')
            .should('be.visible')
            .and('contain', 'Login');
    });

    it('Explicit assertions (expect / assert) after successful login', () => {
        // Login using CSS selectors
        cy.get('input[name=\"username\"]').type('Admin');
        cy.get('input[name=\"password\"]').type('admin123');
        cy.get('button[type=\"submit\"]').click();

        // Explicit assertion using expect on URL
        cy.url().then((url) => {
            expect(url).to.include('/dashboard');
        });

        // Explicit assertion using expect on page heading (CSS)
        cy.get('h6.oxd-text--h6')
            .should('be.visible')
            .then(($heading) => {
                expect($heading.text().toLowerCase()).to.contain('dashboard');
            });

        // Explicit assertion using assert on an element via XPath
        cy.xpath('//span[@class=\"oxd-topbar-header-breadcrumb\"]')
            .should('be.visible')
            .then(($breadcrumb) => {
                assert.isTrue(
                    $breadcrumb.text().toLowerCase().includes('dashboard'),
                    'Breadcrumb should contain Dashboard text'
                );
            });
    });
});
