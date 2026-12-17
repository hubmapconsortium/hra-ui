import { HttpClientModule } from '@angular/common/http';
import { HttpClientTestingModule } from '@angular/common/http/testing';
import { PrivacyPreferencesService } from '@hra-ui/design-system/privacy';
import { Shallow } from 'shallow-render';
import { AppComponent } from './app.component';

describe('AppComponent', () => {
  let shallow: Shallow<AppComponent>;
  beforeEach(async () => {
    shallow = new Shallow(AppComponent)
      .import(HttpClientModule, HttpClientTestingModule)
      .provideMock({ provide: PrivacyPreferencesService, useValue: { launch: jest.fn() } });
  });

  it(`should have as title 'cde-ui'`, async () => {
    await expect(shallow.render()).resolves.toBeTruthy();
  });
});
