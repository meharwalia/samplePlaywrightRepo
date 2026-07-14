import { test, expect } from '../../testFixtures';
import { envConfig } from '../../env-config';
import { ErrorMessage, Route } from '../../ui/enums';
import { PAGE_TITLES } from '../../ui/constants';

test.describe('Authentication', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test.describe('Successful Login', () => {
    test('standard_user can log in and reach inventory', async ({ loginPage, inventoryPage }) => {
      await test.step('Enter credentials', async () => {
        await loginPage.login(envConfig.credentials.standardUser);
      });

      await test.step('Verify redirect to inventory', async () => {
        await inventoryPage.assertUrlContains(Route.Inventory);
        expect(await inventoryPage.getPageTitle()).toBe(PAGE_TITLES.PRODUCTS);
      });
    });

    test('performance_glitch_user can log in', async ({ loginPage, inventoryPage }) => {
      await test.step('Login with performance user', async () => {
        await loginPage.login(envConfig.credentials.performanceUser);
      });

      await test.step('Verify landing on inventory', async () => {
        await inventoryPage.assertUrlContains(Route.Inventory);
      });
    });
  });

  test.describe('Failed Login', () => {
    test('locked_out_user sees locked error', async ({ loginPage }) => {
      await test.step('Attempt login with locked user', async () => {
        const message = await loginPage.loginExpectingError(envConfig.credentials.lockedUser);
        expect(message).toContain(ErrorMessage.LockedUser);
      });
    });

    test('wrong password shows invalid credentials error', async ({ loginPage }) => {
      await test.step('Attempt login with bad password', async () => {
        const message = await loginPage.loginExpectingError({
          username: envConfig.credentials.standardUser.username,
          password: 'wrong_password',
        });
        expect(message).toContain(ErrorMessage.InvalidCredentials);
      });
    });

    test('empty username shows username required error', async ({ loginPage }) => {
      await test.step('Submit with empty username', async () => {
        const message = await loginPage.loginExpectingError({ username: '', password: 'secret_sauce' });
        expect(message).toContain(ErrorMessage.LoginRequired);
      });
    });

    test('empty password shows password required error', async ({ loginPage }) => {
      await test.step('Submit with empty password', async () => {
        const message = await loginPage.loginExpectingError({ username: 'standard_user', password: '' });
        expect(message).toContain(ErrorMessage.PasswordRequired);
      });
    });

    test('empty credentials shows username required error', async ({ loginPage }) => {
      await test.step('Submit with no credentials', async () => {
        const message = await loginPage.loginExpectingError({ username: '', password: '' });
        expect(message).toContain(ErrorMessage.LoginRequired);
      });
    });
  });

  test.describe('Logout', () => {
    test('standard_user can log out and is redirected to login', async ({ loginPage }) => {
      await test.step('Login', async () => {
        await loginPage.login(envConfig.credentials.standardUser);
      });

      await test.step('Open burger menu and logout', async () => {
        const { BurgerMenuComponent } = await import('../../ui/pages/components/burgerMenu');
        const burgerMenu = new BurgerMenuComponent(loginPage['page']);
        await burgerMenu.logout();
      });

      await test.step('Verify return to login page', async () => {
        await loginPage.assertUrlContains('/');
        expect(await loginPage.isLoginButtonVisible()).toBe(true);
      });
    });
  });
});
