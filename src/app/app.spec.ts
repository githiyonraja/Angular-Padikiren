import { TestBed } from '@angular/core/testing';
import { App } from './app';

describe('App', () => {
  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [App],
    })
      .compileComponents();
  });

  it('should create the app', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    expect(app).toBeTruthy();
  });

  it('should render title', async () => {
    const fixture = TestBed.createComponent(App);
    await fixture.whenStable();
    const compiled = fixture.nativeElement as HTMLElement;
    expect(compiled.querySelector('h1')?.textContent).toContain('Hello, app');
  });

  it('should set payment status to success after Pay Now is clicked', () => {
    const fixture = TestBed.createComponent(App);
    const app = fixture.componentInstance;
    fixture.detectChanges();

    const payNowButton = fixture.nativeElement.querySelector('button') as HTMLButtonElement;
    payNowButton.click();
    fixture.detectChanges();

    expect(app.paymentStatus()).toBe('success');
    expect(fixture.nativeElement.querySelector('p')?.textContent).toContain('Succeeded');
    expect(fixture.nativeElement.querySelector('p')?.classList.contains('success')).toBe(true);
  });
});
