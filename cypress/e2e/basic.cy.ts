describe('Future Proof Living', () => {
  beforeEach(() => {
    cy.visit('/')
  })

  it('displays the main heading', () => {
    cy.get('h1')
    .contains('Future Proof Living');
  })
  it('displays the tagline', () => {
    cy.get('.tagline')
    .contains('Find Your Fixer-Upper House and Guarantee the Upgrade');
  })
  it('has a link to enter the app', () => {
    cy.get('a.bttn.primary')
    .should('have.attr', 'href', 'https://futureproofliving.base44.app')
    .and('be.visible');
  })
})
