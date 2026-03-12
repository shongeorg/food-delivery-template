import { test, expect } from '@playwright/test';

/**
 * 🧩 Component Tests
 * 
 * Тести для перевірки всіх компонентів сайту
 * URL: http://localhost:3333 (playwright.config.ts)
 */

test.describe('🧩 Component Tests', () => {
  test.describe.configure({ timeout: 15000, retries: 1 });

  // ============================================================================
  // HEADER & NAVIGATION
  // ============================================================================

  test('Header renders correctly', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const headerExists = await page.evaluate(() => 
      document.querySelector('header.header') !== null
    );
    expect(headerExists).toBeTruthy();

    const navExists = await page.evaluate(() => 
      document.querySelector('nav.nav') !== null
    );
    expect(navExists).toBeTruthy();

    console.log('✅ Header rendered correctly');
  });

  test('Navigation links are visible', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const navLinks = await page.evaluate(() => {
      const links = document.querySelectorAll('.nav-list--desktop .nav-link');
      return Array.from(links).map(link => link.textContent?.trim()).filter(Boolean);
    });
    console.log(`Navigation links: ${navLinks.join(', ')}`);
    expect(navLinks.length).toBeGreaterThanOrEqual(2);

    console.log('✅ Navigation links visible');
  });

  test('Theme toggle button works', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const themeToggle = page.getByRole('link', { name: '🌓' });
    await expect(themeToggle).toBeVisible();

    // Get initial theme
    const initialTheme = await page.evaluate(() => 
      document.documentElement.getAttribute('data-theme')
    );
    console.log(`🌓 Initial theme: ${initialTheme}`);

    // Click toggle
    await themeToggle.click();
    await page.waitForTimeout(500);

    // Check theme changed
    const newTheme = await page.evaluate(() => 
      document.documentElement.getAttribute('data-theme')
    );
    console.log(`🌓 New theme: ${newTheme}`);

    expect(newTheme).not.toBe(initialTheme);
  });

  test('Burger menu opens on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Check burger menu exists
    const burgerExists = await page.evaluate(() => 
      document.querySelector('.burger-menu') !== null
    );
    expect(burgerExists).toBeTruthy();

    // Click burger button
    await page.evaluate(() => {
      const btn = document.querySelector('.btn--burger');
      btn?.click();
    });
    await page.waitForTimeout(500);

    // Check menu is now open
    const isOpen = await page.evaluate(() => {
      const menu = document.querySelector('.burger-menu');
      return menu?.classList.contains('burger-menu--open');
    });
    console.log(`Burger menu open: ${isOpen}`);
    expect(isOpen).toBeTruthy();

    console.log('✅ Burger menu opens on mobile');
  });

  // ============================================================================
  // HERO SECTION
  // ============================================================================

  test('Hero section displays correctly', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const hero = page.locator('.section-hero');
    await expect(hero).toBeVisible();

    const heading = page.locator('.section-hero-heading');
    await expect(heading).toBeVisible();
    await expect(heading).toContainText(/смачна|їжа|доставка/i);

    const cover = page.locator('.section-hero-cover');
    await expect(cover).toBeVisible();

    console.log('✅ Hero section displays correctly');
  });

  test('Hero CTA buttons are visible', async ({ page }) => {
    await page.goto('/');

    const primaryBtn = page.locator('a.btn--pizza').first();
    await expect(primaryBtn).toBeVisible();
    await expect(primaryBtn).toContainText(/замовити/i);

    const outlineBtn = page.locator('a.btn--outline').first();
    await expect(outlineBtn).toBeVisible();

    console.log('✅ Hero CTA buttons visible');
  });

  // ============================================================================
  // CATALOG & CATEGORIES
  // ============================================================================

  test('Category tabs display correctly', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Check categories exist
    const categoriesCount = await page.evaluate(() => 
      document.querySelectorAll('.category-tab').length
    );
    console.log(`Category tabs count: ${categoriesCount}`);
    expect(categoriesCount).toBeGreaterThanOrEqual(5);

    const pizzaTab = page.getByRole('link', { name: /🍕.*Піца/i });
    await expect(pizzaTab).toBeVisible();

    const sushiTab = page.getByRole('link', { name: /🍣.*Суші/i });
    await expect(sushiTab).toBeVisible();

    console.log('✅ Category tabs display correctly');
  });

  test('Product cards display correctly', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Check products exist
    const productsCount = await page.evaluate(() => 
      document.querySelectorAll('.product-card').length
    );
    console.log(`Product cards count: ${productsCount}`);
    expect(productsCount).toBeGreaterThanOrEqual(3);

    const firstProduct = await page.evaluate(() => {
      const card = document.querySelector('.product-card');
      return card ? {
        title: card.querySelector('.product-title')?.textContent,
        price: card.querySelector('.product-price')?.textContent
      } : null;
    });
    console.log(`First product: ${JSON.stringify(firstProduct)}`);
    expect(firstProduct).toBeTruthy();

    console.log('✅ Product cards display correctly');
  });

  // ============================================================================
  // SLIDER SECTION
  // ============================================================================

  test('Slider section displays correctly', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Check slider exists
    const sliderExists = await page.evaluate(() => 
      document.querySelector('.section-slider') !== null
    );
    expect(sliderExists).toBeTruthy();

    const slidesCount = await page.evaluate(() => 
      document.querySelectorAll('.slide').length
    );
    console.log(`Slider slides count: ${slidesCount}`);
    expect(slidesCount).toBeGreaterThanOrEqual(3);

    console.log('✅ Slider section displays correctly');
  });

  // ============================================================================
  // FEATURES SECTION
  // ============================================================================

  test('Features section displays correctly', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Check features section exists
    const featuresExists = await page.evaluate(() => 
      document.querySelector('.section-features') !== null
    );
    expect(featuresExists).toBeTruthy();

    const featuresCount = await page.evaluate(() => 
      document.querySelectorAll('.feature-card').length
    );
    console.log(`Feature cards count: ${featuresCount}`);
    expect(featuresCount).toBeGreaterThanOrEqual(3);

    console.log('✅ Features section displays correctly');
  });

  // ============================================================================
  // FOOTER
  // ============================================================================

  test('Footer renders correctly', async ({ page }) => {
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const footerExists = await page.evaluate(() => 
      document.querySelector('footer.footer') !== null
    );
    expect(footerExists).toBeTruthy();

    const footerLinks = await page.evaluate(() => 
      document.querySelectorAll('footer.footer .nav-link').length
    );
    console.log(`Footer links count: ${footerLinks}`);
    expect(footerLinks).toBeGreaterThanOrEqual(3);

    console.log('✅ Footer renders correctly');
  });

  // ============================================================================
  // CATALOG PAGE
  // ============================================================================

  test('Catalog page loads correctly', async ({ page }) => {
    await page.goto('/catalog');
    await page.waitForLoadState('networkidle');

    const heading = page.locator('h1, h2').first();
    await expect(heading).toBeVisible();

    const categoriesCount = await page.evaluate(() => 
      document.querySelectorAll('.category-tab').length
    );
    console.log(`Catalog categories: ${categoriesCount}`);
    expect(categoriesCount).toBeGreaterThanOrEqual(5);

    const productsCount = await page.evaluate(() => 
      document.querySelectorAll('.product-card').length
    );
    console.log(`Catalog products: ${productsCount}`);
    expect(productsCount).toBeGreaterThanOrEqual(4);

    console.log('✅ Catalog page loads correctly');
  });

  // ============================================================================
  // CART PAGE
  // ============================================================================

  test('Cart page loads correctly', async ({ page }) => {
    await page.goto('/cart');
    await page.waitForLoadState('networkidle');

    const heading = page.locator('h2').first();
    await expect(heading).toBeVisible();

    const cartLayout = page.locator('.cart-layout');
    await expect(cartLayout).toBeVisible();

    const cartSummary = page.locator('.cart-summary');
    await expect(cartSummary).toBeVisible();

    const checkoutBtn = page.locator('a[href="/checkout"]');
    await expect(checkoutBtn).toBeVisible();

    console.log('✅ Cart page loads correctly');
  });

  // ============================================================================
  // CHECKOUT PAGE
  // ============================================================================

  test('Checkout page loads correctly', async ({ page }) => {
    await page.goto('/checkout');
    await page.waitForLoadState('networkidle');

    const heading = page.locator('h2').first();
    await expect(heading).toBeVisible();

    const form = page.locator('form.form');
    await expect(form).toBeVisible();

    const nameInput = page.locator('#name');
    await expect(nameInput).toBeVisible();

    const phoneInput = page.locator('#phone');
    await expect(phoneInput).toBeVisible();

    const submitBtn = page.locator('button[type="submit"]');
    await expect(submitBtn).toBeVisible();

    console.log('✅ Checkout page loads correctly');
  });

  // ============================================================================
  // ACCOUNT PAGE
  // ============================================================================

  test('Account page loads correctly', async ({ page }) => {
    await page.goto('/account');
    await page.waitForLoadState('networkidle');

    const heading = page.locator('h2').first();
    await expect(heading).toBeVisible();

    const loginForm = page.locator('#login form');
    await expect(loginForm).toBeVisible();

    const registerForm = page.locator('#register form');
    await expect(registerForm).toBeVisible();

    console.log('✅ Account page loads correctly');
  });

  // ============================================================================
  // ABOUT PAGE
  // ============================================================================

  test('About page loads correctly', async ({ page }) => {
    await page.goto('/about');
    await page.waitForLoadState('networkidle');

    const heading = page.locator('h1').first();
    await expect(heading).toBeVisible();

    const aboutSection = page.locator('.section').first();
    await expect(aboutSection).toBeVisible();

    // Check stats section exists
    const hasStats = await page.evaluate(() => 
      document.body.textContent?.includes('50 000+')
    );
    console.log(`About page has stats: ${hasStats}`);
    expect(hasStats).toBeTruthy();

    console.log('✅ About page loads correctly');
  });

  // ============================================================================
  // RESPONSIVE DESIGN
  // ============================================================================

  test('Site is responsive on mobile', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 667 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const headerExists = await page.evaluate(() => 
      document.querySelector('header.header') !== null
    );
    expect(headerExists).toBeTruthy();

    // Burger menu exists in DOM (but hidden by default)
    const burgerMenuExists = await page.evaluate(() => 
      document.querySelector('.burger-menu') !== null
    );
    console.log(`Burger menu exists: ${burgerMenuExists}`);
    expect(burgerMenuExists).toBeTruthy();

    console.log('✅ Site is responsive on mobile');
  });

  test('Site is responsive on tablet', async ({ page }) => {
    await page.setViewportSize({ width: 768, height: 1024 });
    await page.goto('/');
    await page.waitForLoadState('networkidle');

    const headerExists = await page.evaluate(() => 
      document.querySelector('header.header') !== null
    );
    expect(headerExists).toBeTruthy();

    const navLinksCount = await page.evaluate(() => 
      document.querySelectorAll('.nav-list--desktop .nav-link').length
    );
    console.log(`Tablet nav links: ${navLinksCount}`);
    expect(navLinksCount).toBeGreaterThanOrEqual(2);

    console.log('✅ Site is responsive on tablet');
  });

  // ============================================================================
  // COMPONENT SUMMARY REPORT
  // ============================================================================

  test('📋 Component Summary Report', async ({ page }) => {
    console.log('\n' + '='.repeat(70));
    console.log('🧩 COMPONENT TESTS REPORT');
    console.log('='.repeat(70));
    console.log(`📍 Base URL: http://localhost:3333`);
    console.log(`📅 Date: ${new Date().toLocaleString('uk-UA')}`);
    console.log('='.repeat(70));

    await page.goto('/');
    await page.waitForLoadState('networkidle');

    // Header
    const header = await page.locator('header.header').count();
    console.log(`\n📰 Header: ${header > 0 ? '✅' : '❌'}`);

    // Navigation
    const navLinks = await page.locator('.nav-link').count();
    console.log(`🔗 Navigation links: ${navLinks}`);

    // Hero
    const hero = await page.locator('.section-hero').count();
    console.log(`🦸 Hero section: ${hero > 0 ? '✅' : '❌'}`);

    // Categories
    const categories = await page.locator('.category-tab').count();
    console.log(`📑 Category tabs: ${categories}`);

    // Products
    const products = await page.locator('.product-card').count();
    console.log(`🛍️ Product cards: ${products}`);

    // Slider
    const slides = await page.locator('.slide').count();
    console.log(`🎞️ Slider slides: ${slides}`);

    // Features
    const features = await page.locator('.feature-card').count();
    console.log(`⭐ Feature cards: ${features}`);

    // Footer
    const footer = await page.locator('footer.footer').count();
    console.log(`📍 Footer: ${footer > 0 ? '✅' : '❌'}`);

    console.log('\n' + '='.repeat(70));
    console.log('✅ Component tests completed');
    console.log('='.repeat(70) + '\n');

    expect(header).toBeGreaterThan(0);
    expect(navLinks).toBeGreaterThan(0);
  });
});
