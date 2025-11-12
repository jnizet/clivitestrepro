import { TestBed } from '@angular/core/testing';
import { AppComponent } from './app.component';
import { provideRouter, RouterOutlet } from '@angular/router';
import { page } from 'vitest/browser';
import { By } from '@angular/platform-browser';
import { beforeEach, describe, expect, test } from 'vitest';

class AppComponentTester {
  readonly fixture = TestBed.createComponent(AppComponent);
  readonly root = page.elementLocator(this.fixture.nativeElement);
  readonly routerOutlet = this.fixture.debugElement.query(By.directive(RouterOutlet));
}

describe('AppComponent', () => {
  let tester: AppComponentTester;

  beforeEach(async () => {
    TestBed.configureTestingModule({
      providers: [
        provideRouter([])
      ]
    });

    tester = new AppComponentTester();
  });

  test('should create the app and show a router outlet', async () => {
    await expect.element(tester.root).toBeVisible();
    await expect.element(tester.root).toHaveTextContent('Hello');
    expect(tester.routerOutlet).toBeTruthy();
  });
});
