/* 1 - getByRole ->por rol (boton link area)
2 - getByText ->por texto visible
3 - getByLabel ->por etiqueta de formulario
4 - getByPlaceholder ->por placeholder
5 - getByAltText ->por alt text
6 - getByTitle ->por titulo
7 - getByTestId ->por test-id
8 - locator('css') ->por css
9 - locator('xpath') ->por path */

import {test, expect} from '@playwright/test'

test.only('Sección 2.1 - Localizadores', async ({page}) => {
    await page.goto('https://practice.expandtesting.com/locators')
    //1) getByRole ->boton Add Item

    const btnAddItem = page.getByRole('button', {name: 'Add Item'})
    await  btnAddItem.scrollIntoViewIfNeeded() //hace scroll para ver en pantalla 
    await btnAddItem.highlight() //lo ilumina 
    await page.waitForTimeout(1500)

    const btnContacto = page.getByRole('link', {name: 'Contact'})
    await btnContacto.scrollIntoViewIfNeeded()
    await btnContacto.highlight()
    await btnContacto.click()
    await page.waitForTimeout(1500)
})