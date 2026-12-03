const { test, expect } = require('@playwright/test');

test.use({
  launchOptions: {
    slowMo: 3000,
  }
});

  // Funcion reutilizable para no repetir el login
async function iniciarSesion(page, usuario, password) {
  await page.goto('https://www.saucedemo.com/');
  // Espera explicita: esperar a que cargue el campo de usuario
  await page.waitForSelector('#user-name');
  await page.fill('#user-name', usuario);
  await page.fill('#password', password);
  await page.click('#login-button');
}

test('1. Login exitoso - carga el inventario', async ({ page }) => {
  await iniciarSesion(page, 'standard_user', 'secret_sauce');

  // Espera explicita + asercion
  await expect(page.locator('.title')).toBeVisible();
  await expect(page.locator('.title')).toHaveText('Products');

  await page.click('#react-burger-menu-btn');
  await page.click('#logout_sidebar_link');
  await expect(page.locator('#login-button')).toBeVisible();
});

test('2. Escenario negativo - contrasena incorrecta', async ({ page }) => {
  await iniciarSesion(page, 'standard_user', 'ultrasist');

  // Validar el texto EXACTO del error
  const mensajeError = page.locator('[data-test="error"]');
  await expect(mensajeError).toBeVisible();
  await expect(mensajeError).toHaveText('Epic sadface: Username and password do not match any user in this service');
});

test('3. Agregar al carrito y validar nombre y precio', async ({ page }) => {
  await iniciarSesion(page, 'standard_user', 'secret_sauce');
  await expect(page.locator('.title')).toHaveText('Products');

  // Agregar la mochila
  await page.click('#add-to-cart-sauce-labs-backpack');
  await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

  // Navegar al carrito
  await page.click('.shopping_cart_link');

  // Espera explicita a que cargue el carrito
  await page.waitForSelector('.cart_item');

  // Validar que el nombre y precio coinciden con lo seleccionado
  await expect(page.locator('.inventory_item_name')).toHaveText('Sauce Labs Backpack');
  await expect(page.locator('.inventory_item_price')).toHaveText('$29.99');
});