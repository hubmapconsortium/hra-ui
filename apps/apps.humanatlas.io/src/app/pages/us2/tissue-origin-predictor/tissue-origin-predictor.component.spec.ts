import { provideHttpClient } from '@angular/common/http';
import { provideHttpClientTesting } from '@angular/common/http/testing';
import { signal } from '@angular/core';
import { TestBed } from '@angular/core/testing';
import { render, screen } from '@testing-library/angular';
import userEvent from '@testing-library/user-event';
import { SAMPLE_FILE, TissueOriginPredictorComponent } from './tissue-origin-predictor.component';
import { Router } from '@angular/router';
import { MatIconTestingModule } from '@angular/material/icon/testing';
import { provideAssetHref } from '@hra-ui/common/url';

describe('TissueOriginPredictorComponent', () => {
  const providers = [provideHttpClient(), provideHttpClientTesting(), provideAssetHref('http://localhost/')];
  const imports = [MatIconTestingModule];

  it('should create', async () => {
    const result = render(TissueOriginPredictorComponent, {
      imports,
      providers,
    });
    await expect(result).resolves.toBeTruthy();
  });

  it('should title the page with the tool name', async () => {
    await render(TissueOriginPredictorComponent, { imports, providers });

    expect(screen.getByRole('heading', { level: 1, name: 'Tissue Origin Predictor' })).toBeInTheDocument();
  });

  it('should name the predict card heading with its step', async () => {
    await render(TissueOriginPredictorComponent, { imports, providers });

    expect(
      screen.getByRole('heading', { level: 2, name: /^Step 3 of 3: ?Predict tissue origin$/ }),
    ).toBeInTheDocument();
  });

  it('should name the filter card heading with its step, and label its fields', async () => {
    await render(TissueOriginPredictorComponent, { imports, providers });

    expect(
      screen.getByRole('heading', { level: 2, name: /^Step 2 of 3: ?Optional: filter data$/ }),
    ).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Organ' })).toBeInTheDocument();
    expect(screen.getByRole('combobox', { name: 'Annotation tool' })).toBeInTheDocument();
  });

  it('should use user uploaded file when user clicks on the Upload File', async () => {
    const mockCSVFile = new File([''], 'uploaded-file.csv', { type: 'text/csv' });

    const { fixture } = await render(TissueOriginPredictorComponent, { imports, providers });

    const fileInput = screen.getByTestId('file-input');
    await userEvent.upload(fileInput, mockCSVFile);
    fixture.detectChanges();

    const file = screen.getByText('uploaded-file.csv');
    expect(file).toBeInTheDocument();
  });

  it('should use sample file when user clicks on the Use sample button', async () => {
    const mockFile = new File([''], 'sample.csv', { type: 'text/plain' });

    const { fixture } = await render(TissueOriginPredictorComponent, {
      imports,
      providers: [...providers, { provide: SAMPLE_FILE, useValue: { value: { asReadonly: () => signal(mockFile) } } }],
    });

    TestBed.inject(SAMPLE_FILE);

    const useSampleButton = screen.getByText('Use sample');
    await userEvent.click(useSampleButton);
    fixture.detectChanges();

    const file = screen.getByText('sample.csv');
    expect(file).toBeInTheDocument();
  });

  it('should navigate to the result page when user clicks on the Predict button', async () => {
    await render(TissueOriginPredictorComponent, { imports, providers });

    const router = TestBed.inject(Router);
    const routerSpy = jest.spyOn(router, 'navigate').mockResolvedValue(true);

    const mockCSVFile = new File([''], 'uploaded-file.csv', { type: 'text/csv' });
    const fileInput = screen.getByTestId('file-input');
    await userEvent.upload(fileInput, mockCSVFile);

    const predictButton = screen.getByText('Predict');
    await userEvent.click(predictButton);

    expect(routerSpy).toHaveBeenCalled();
  });
});
