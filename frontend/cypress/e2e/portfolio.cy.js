describe('Portfolio visitor journey', () => {
  it('opens the Projects page from the Home page', () => {
    cy.visit('/')

    cy.contains('h1', 'Building practical software with')
      .should('be.visible')

    cy.contains('a', 'Explore My Projects').click()

    cy.url().should('include', '#/projects')

    cy.contains('h1', 'Projects with evidence behind them.')
      .should('be.visible')

    cy.contains('h2', 'ReqMind RAG Requirements Assistant')
      .should('be.visible')
  })
})