import { signal } from '@angular/core';
import { ComponentFixture, TestBed } from '@angular/core/testing';
import { provideRouter } from '@angular/router';
import {
  ANALYTICS_LOADER,
  CONSENT_STORAGE_KEY,
  ConsentService,
} from '../../services/consent.service';
import { LanguageService } from '../../services/language.service';
import { CookieBannerComponent } from './cookie-banner.component';

describe('CookieBannerComponent', () => {
  let fixture: ComponentFixture<CookieBannerComponent>;
  let consent: ConsentService;
  const languageRO = signal(true);

  const banner = (): HTMLElement | null =>
    fixture.nativeElement.querySelector('.cookie-banner');
  const button = (label: string): HTMLButtonElement =>
    Array.from(
      fixture.nativeElement.querySelectorAll('button') as HTMLButtonElement[],
    ).find((b) => b.textContent?.trim() === label)!;

  beforeEach(() => {
    localStorage.clear();
    languageRO.set(true);
    TestBed.configureTestingModule({
      imports: [CookieBannerComponent],
      providers: [
        provideRouter([]),
        { provide: LanguageService, useValue: { language: languageRO } },
        {
          provide: ANALYTICS_LOADER,
          useValue: () => Promise.resolve({ setEnabled: vi.fn() }),
        },
      ],
    });
    consent = TestBed.inject(ConsentService);
    fixture = TestBed.createComponent(CookieBannerComponent);
  });

  afterEach(() => localStorage.clear());

  it('stays hidden until the stored answer has been read', () => {
    fixture.detectChanges();
    expect(banner()).toBeNull();
  });

  it('asks a first-time visitor in Romanian, with a link to the privacy policy', () => {
    consent.init();
    fixture.detectChanges();

    expect(banner()!.textContent).toContain('Acceptați cookie-urile?');
    expect(banner()!.querySelector('a')!.getAttribute('href')).toBe('/privacy');
    expect(button('Accept')).toBeDefined();
    expect(button('Refuz')).toBeDefined();
  });

  it('asks in German on the German pages', () => {
    languageRO.set(false);
    consent.init();
    fixture.detectChanges();

    expect(banner()!.textContent).toContain('Cookies erlauben?');
    expect(button('Akzeptieren')).toBeDefined();
    expect(button('Ablehnen')).toBeDefined();
  });

  it('stays hidden for a visitor who already answered', () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, 'denied');
    consent.init();
    fixture.detectChanges();

    expect(banner()).toBeNull();
  });

  it('records an acceptance', () => {
    consent.init();
    fixture.detectChanges();

    button('Accept').click();
    fixture.detectChanges();

    expect(consent.choice()).toBe('granted');
  });

  it('records a refusal', () => {
    consent.init();
    fixture.detectChanges();

    button('Refuz').click();
    fixture.detectChanges();

    expect(consent.choice()).toBe('denied');
  });

  it('takes focus when reopened, and gives it back once answered', async () => {
    localStorage.setItem(CONSENT_STORAGE_KEY, 'denied');
    consent.init();
    fixture.detectChanges();
    const opener = document.createElement('button');
    document.body.appendChild(opener);
    opener.focus();

    consent.reopen();
    fixture.detectChanges();
    await fixture.whenStable();
    expect(document.activeElement).toBe(banner());

    button('Accept').click();
    expect(document.activeElement).toBe(opener);
    opener.remove();
  });
});
