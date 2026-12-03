# Parte 1 - Automatizacion con Playwright - Saucedemo

## Que hace este proyecto
Automatiza 3 escenarios en https://www.saucedemo.com/
1. Login exitoso, valida inventario y cierra sesion
2. Login con contraseña incorrecta y valida mensaje de error
3. Agrega Sauce Labs Backpack al carrito y valida nombre y precio

## Requisitos
- Node.js instalado
- Visual Studio Code

## Como instalar
```bash
npm install
npx playwright install
```
## para ejecutar el script
```bash
npx playwright test --headed
```

## Resultado esperado
3 passed (todo ok)