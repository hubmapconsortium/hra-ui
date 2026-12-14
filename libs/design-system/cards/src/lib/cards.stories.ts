import { MatIconModule } from '@angular/material/icon';
import { ButtonsModule } from '@hra-ui/design-system/buttons';
import { ActionCardActionComponent, ActionCardComponent } from '@hra-ui/design-system/cards/action-card';
import { CollectionCardActionComponent, CollectionCardComponent } from '@hra-ui/design-system/cards/collection-card';
import { ContentButtonComponent } from '@hra-ui/design-system/cards/content-button';
import { CountCardComponent } from '@hra-ui/design-system/cards/count-card';
import { FlatCardActionsComponent, FlatCardComponent } from '@hra-ui/design-system/cards/flat-card';
import { GalleryCardComponent } from '@hra-ui/design-system/cards/gallery-card';
import { ProfileCardComponent } from '@hra-ui/design-system/cards/profile-card';
import { moduleMetadata, type Meta, type StoryObj } from '@storybook/angular';

const meta: Meta = {
  title: 'Design System/Cards/All Cards',
  parameters: {
    design: {
      type: 'figma',
      url: 'https://www.figma.com/design/gQEMLugLjweDvbsNNUVffD/AtlasNG-Design-System-Repository?node-id=9459-22094',
    },
  },
  decorators: [
    moduleMetadata({
      imports: [
        ActionCardActionComponent,
        ActionCardComponent,
        ButtonsModule,
        CollectionCardActionComponent,
        CollectionCardComponent,
        ContentButtonComponent,
        CountCardComponent,
        FlatCardActionsComponent,
        FlatCardComponent,
        GalleryCardComponent,
        MatIconModule,
        ProfileCardComponent,
      ],
    }),
  ],
};
export default meta;
type Story = StoryObj;

const IMAGE = 'assets/ui-images/placeholder.png';
const DESCRIPTION = 'Short description about this Human Reference Atlas item. It must be less than 125 characters.';

export const AllCards: Story = {
  render: () => ({
    props: {
      image: IMAGE,
      tags: ['Label', 'Label'],
      collectionTags: [
        { icon: 'label', text: 'Label' },
        { icon: 'label', text: 'Label' },
      ],
    },
    template: `
      <div class="cards">
        <figure>
          <figcaption>Action card: elevated</figcaption>
          <hra-action-card variant="elevated" subtagline="Subtitle text" tagline="Title text" [image]="image">
            ${DESCRIPTION}
            <hra-action-card-action><button mat-button>Action</button></hra-action-card-action>
            <hra-action-card-action alignment="right"><button mat-flat-button>Action</button></hra-action-card-action>
          </hra-action-card>
        </figure>

        <figure>
          <figcaption>Action card: outlined with icons</figcaption>
          <hra-action-card variant="outlined-with-icons" tagline="Card label" [icons]="['misc:data']">
            ${DESCRIPTION}
            <hra-action-card-action><a hraHyperlink href="https://humanatlas.io">Action</a></hra-action-card-action>
            <hra-action-card-action alignment="right"><a hraHyperlink href="https://humanatlas.io">Action</a></hra-action-card-action>
          </hra-action-card>
        </figure>

        <figure>
          <figcaption>Action card: outlined</figcaption>
          <hra-action-card variant="outlined" eyebrow="Eyebrow" tagline="Card label">
            Short description about this item.
            <hra-action-card-action><a hraHyperlink href="https://humanatlas.io">Action</a></hra-action-card-action>
            <hra-action-card-action alignment="right"><a hraHyperlink href="https://humanatlas.io">Action</a></hra-action-card-action>
          </hra-action-card>
        </figure>

        <figure>
          <figcaption>Action card: outlined with image</figcaption>
          <hra-action-card variant="outlined" tagline="Card label" [image]="image">
            ${DESCRIPTION}
            <hra-action-card-action><a hraHyperlink href="https://humanatlas.io">Action</a></hra-action-card-action>
            <hra-action-card-action alignment="right"><a hraHyperlink href="https://humanatlas.io">Action</a></hra-action-card-action>
          </hra-action-card>
        </figure>

        <figure>
          <figcaption>Collection card</figcaption>
          <hra-collection-card
            tagline="Tagline"
            label="Label"
            supportingText="Supporting text"
            [image]="image"
            [icons]="['misc:data']"
            [taglineChips]="tags"
            [tags]="collectionTags"
          >
            <hra-collection-card-action>
              <button mat-flat-button>Action</button>
              <button mat-icon-button aria-label="More actions"><mat-icon>more_vert</mat-icon></button>
            </hra-collection-card-action>
            <hra-collection-card-action alignment="right"><button mat-button>Action</button></hra-collection-card-action>
          </hra-collection-card>
        </figure>

        <figure>
          <figcaption>Gallery card</figcaption>
          <hra-gallery-card
            tagline="Title medium hyperlink that truncates and shows info on hover and is very long"
            date="March 15, 2024"
            link="https://humanatlas.io"
            [imageSrc]="image"
            [tags]="tags"
            [external]="true"
          />
        </figure>

        <figure>
          <figcaption>Content button (styled on the cns-website branch)</figcaption>
          <hra-content-button
            tagline="Title medium hyperlink that truncates and shows info on hover and is very long"
            date="March 15, 2024"
            link="https://humanatlas.io"
            [imageSrc]="image"
            [tags]="tags"
          />
        </figure>

        <figure>
          <figcaption>Profile card</figcaption>
          <hra-profile-card name="Firstname Lastname" description="Occupation, Company" [pictureUrl]="image">
            <a hraHyperlink href="https://humanatlas.io">Action</a>
          </hra-profile-card>
        </figure>

        <figure>
          <figcaption>Count card</figcaption>
          <hra-count-card [count]="250" suffix="+" label="Label text" icon="misc:data" />
        </figure>

        <figure class="wide">
          <figcaption>Flat card</figcaption>
          <hra-flat-card tagline="Flat card title" [showDivider]="true" [showButtonsFooter]="true" [showHelpButton]="true">
            <p class="placeholder">Placeholder content</p>
            <hra-flat-card-actions>
              <button mat-button>Action</button>
              <button mat-flat-button>Action</button>
            </hra-flat-card-actions>
          </hra-flat-card>
        </figure>
      </div>
    `,
    styles: [
      `
        .cards {
          display: grid;
          grid-template-columns: repeat(auto-fill, minmax(21rem, 1fr));
          gap: 2rem;
          align-items: start;
        }

        figure {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
          margin: 0;
        }

        figcaption {
          font: var(--mat-sys-body-small);
          color: var(--mat-sys-on-surface-variant);
        }

        .wide {
          grid-column: 1 / -1;
        }

        .placeholder {
          margin: 0;
          font: var(--mat-sys-body-medium);
          color: var(--mat-sys-on-surface-variant);
        }

        hra-flat-card-actions {
          display: flex;
          justify-content: space-between;
          width: 100%;
        }
      `,
    ],
  }),
};
