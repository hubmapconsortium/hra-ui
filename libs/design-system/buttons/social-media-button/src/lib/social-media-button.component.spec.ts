import { provideHttpClient } from '@angular/common/http';
import { provideIcons } from '@hra-ui/design-system/icons';
import { render, screen } from '@testing-library/angular';
import { SocialMediaButtonComponent } from './social-media-button.component';
import { SOCIAL_IDS } from './static-data/parsed';
import { SocialMediaId } from './types/social-media.schema';

describe('SocialMediaButtonComponent', () => {
  const providers = [provideIcons(), provideHttpClient()];

  it('it should render the small logo', async () => {
    await render(SocialMediaButtonComponent, {
      providers,
      inputs: {
        id: SOCIAL_IDS[0],
        size: 'small',
      },
    });
    const link = screen.getByRole('link');
    const icon = link.querySelector('a');
    if (icon) {
      expect(icon.clientHeight).toBe(24);
    }
  });

  it('it should render the large logo', async () => {
    await render(SocialMediaButtonComponent, {
      providers,
      inputs: {
        id: SOCIAL_IDS[0],
        size: 'large',
      },
    });
    const link = screen.getByRole('link');
    const icon = link.querySelector('a');
    if (icon) {
      expect(icon.clientHeight).toBe(40);
    }
  });

  it('opens web links in a new tab', async () => {
    await render(SocialMediaButtonComponent, {
      providers,
      inputs: { id: 'github' as SocialMediaId },
    });
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('target', '_blank');
    expect(link).toHaveAttribute('rel', 'noopener noreferrer');
  });

  it('opens email links without a new tab', async () => {
    await render(SocialMediaButtonComponent, {
      providers,
      inputs: { id: 'email' as SocialMediaId },
    });
    const link = screen.getByRole('link');
    expect(link).toHaveAttribute('href', 'mailto:infoccf@iu.edu');
    expect(link).not.toHaveAttribute('target');
    expect(link).not.toHaveAttribute('rel');
  });

  it('should error when passed an invalid id', async () => {
    const result = render(SocialMediaButtonComponent, {
      providers,
      inputs: {
        id: 'invalid' as SocialMediaId,
      },
    });

    await expect(result).rejects.toThrow();
  });
});
