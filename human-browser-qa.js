const { chromium } = require("playwright");

const URL = "https://ysyglobaloffers.netlify.app/";

// Función para generar un retardo aleatorio dentro de un rango
const randomDelay = (min, max) =>
  new Promise(resolve => setTimeout(resolve, Math.floor(Math.random() * (max - min + 1)) + min));

// Función para generar un número aleatorio entre min y max
const getRandomNumber = (min, max) => {
  return Math.floor(Math.random() * (max - min + 1)) + min;
};

const device = {
  name: "Pixel_9_US",
  config: {
    viewport: {
      width: 412,
      height: 915
    },
    userAgent: "Mozilla/5.0 (Linux; Android 15; Pixel 9)",
    isMobile: true,
    hasTouch: true
  },
  locale: "en-US",
  timezoneId: "America/Los_Angeles",

  // 🔹 DATOS DEL PROXY ACTUALIZADOS
  proxy: {
    server: "http://geo.vibeproxies.com:8080",
    username: "260708019xkyz9e-country-US-state-florida-session-1m3dms12-time-long",
    password: "50qeiajmpk6c"
  }
};

(async () => {
  const browser = await chromium.launch({
    headless: true
  });

  const context = await browser.newContext({
    ...device.config,
    locale: device.locale,
    timezoneId: device.timezoneId,
    proxy: {
      server: device.proxy.server,
      username: device.proxy.username,
      password: device.proxy.password
    }
  });

  const page = await context.newPage();

  try {
    console.log("🚀 Iniciando prueba con simulación humana:", device.name);

    await page.goto(URL, {
      waitUntil: "domcontentloaded"
    });

    console.log("✅ Página cargada");

    // Retardo inicial aleatorio para simular tiempo de lectura
    await randomDelay(5000, 15000); // Entre 5 y 15 segundos

    // Desplazamientos aleatorios y más humanos
    const scrollCount = getRandomNumber(2, 5); // Entre 2 y 5 scrolls
    for (let i = 0; i < scrollCount; i++) {
      const scrollAmount = getRandomNumber(300, 800); // Cantidad de scroll aleatoria
      await page.mouse.wheel(0, scrollAmount);
      await randomDelay(2000, 5000); // Retardo aleatorio entre scrolls
    }

    // Buscar elementos clickeables visibles
    const clickable = page.locator(
      "button:visible, a:visible, [role='button']:visible, input:visible"
    );

    const count = await clickable.count();
    console.log("🖱️ Elementos clickeables encontrados:", count);

    // Simular acciones durante 30 segundos (scrolls y movimientos de ratón)
    console.log("⏳ Realizando acciones durante 30 segundos...");
    const startTime = Date.now();
    while (Date.now() - startTime < 30000) {
      // Realizar scrolls aleatorios
      const scrollAmount = getRandomNumber(100, 500);
      await page.mouse.wheel(0, scrollAmount);
      await randomDelay(1000, 3000);

      // Mover el ratón aleatoriamente (sin hacer clic)
      const randomX = getRandomNumber(0, device.config.viewport.width);
      const randomY = getRandomNumber(0, device.config.viewport.height);
      await page.mouse.move(randomX, randomY, { steps: getRandomNumber(5, 10) });
      await randomDelay(500, 1500);
    }
    console.log("✅ Acciones de 30 segundos completadas.");

    // Secuencia de clics y navegación específica
    const clickableElements = await page.locator("button:visible, a:visible, [role='button']:visible, input:visible").all();

    if (clickableElements.length > 0) {
      // Primer clic
      try {
        const element1 = clickableElements[0];
        const box1 = await element1.boundingBox();
        if (box1) {
          const targetX1 = getRandomNumber(box1.x + 5, box1.x + box1.width - 5);
          const targetY1 = getRandomNumber(box1.y + 5, box1.y + box1.height - 5);
          await page.mouse.move(targetX1, targetY1, { steps: getRandomNumber(5, 15) });
          await randomDelay(500, 1500);
          await element1.click({ timeout: 3000 });
          console.log(`✅ Primer clic realizado en (${targetX1}, ${targetY1})`);
        }
      } catch (e) {
        console.log(`⚠️ No se pudo realizar el primer clic:`, e.message);
      }

      await randomDelay(5000, 5000); // Esperar 5 segundos

      // Segundo clic
      if (clickableElements.length > 1) {
        try {
          const element2 = clickableElements[1];
          const box2 = await element2.boundingBox();
          if (box2) {
            const targetX2 = getRandomNumber(box2.x + 5, box2.x + box2.width - 5);
            const targetY2 = getRandomNumber(box2.y + 5, box2.y + box2.height - 5);
            await page.mouse.move(targetX2, targetY2, { steps: getRandomNumber(5, 15) });
            await randomDelay(500, 1500);
            await element2.click({ timeout: 3000 });
            console.log(`✅ Segundo clic realizado en (${targetX2}, ${targetY2})`);
          }
        } catch (e) {
          console.log(`⚠️ No se pudo realizar el segundo clic:`, e.message);
        }
      }

      await randomDelay(5000, 5000); // Esperar 5 segundos

      // Volver atrás
      try {
        await page.goBack();
        console.log("↩️ Navegación: Volver atrás");
        await randomDelay(2000, 4000); // Retardo después de volver atrás
      } catch (e) {
        console.log(`⚠️ No se pudo volver atrás:`, e.message);
      }

      // Tercer clic (en un elemento diferente si es posible, o el primero si no hay más)
      if (clickableElements.length > 2) {
        try {
          const element3 = clickableElements[2];
          const box3 = await element3.boundingBox();
          if (box3) {
            const targetX3 = getRandomNumber(box3.x + 5, box3.x + box3.width - 5);
            const targetY3 = getRandomNumber(box3.y + 5, box3.y + box3.height - 5);
            await page.mouse.move(targetX3, targetY3, { steps: getRandomNumber(5, 15) });
            await randomDelay(500, 1500);
            await element3.click({ timeout: 3000 });
            console.log(`✅ Tercer clic realizado en (${targetX3}, ${targetY3})`);
          }
        } catch (e) {
          console.log(`⚠️ No se pudo realizar el tercer clic:`, e.message);
        }
      } else if (clickableElements.length > 0) {
        // Si no hay un tercer elemento distinto, intentar hacer clic en el primero de nuevo
        try {
          const element3 = clickableElements[0];
          const box3 = await element3.boundingBox();
          if (box3) {
            const targetX3 = getRandomNumber(box3.x + 5, box3.x + box3.width - 5);
            const targetY3 = getRandomNumber(box3.y + 5, box3.y + box3.height - 5);
            await page.mouse.move(targetX3, targetY3, { steps: getRandomNumber(5, 15) });
            await randomDelay(500, 1500);
            await element3.click({ timeout: 3000 });
            console.log(`✅ Tercer clic (en el primer elemento) realizado en (${targetX3}, ${targetY3})`);
          }
        } catch (e) {
          console.log(`⚠️ No se pudo realizar el tercer clic (en el primer elemento):`, e.message);
        }
      }
    } else {
      console.log("⚠️ No se encontraron elementos clickeables para la secuencia de clics.");
    }

    await page.screenshot({
      path: "qa-result-humanized.png",
      fullPage: true
    });

    console.log("📸 Captura guardada como qa-result-humanized.png");

  } catch (error) {
    console.log("❌ Error general:", error.message);
  }

  await context.close();
  await browser.close();

  console.log("🏁 Prueba con simulación humana terminada");
})();
