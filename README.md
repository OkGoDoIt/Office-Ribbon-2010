# Office Ribbon 2010 (Modernized)

A modernized fork of the **Office 2010 Style Ribbon Toolbar** in HTML, CSS, and JavaScript, originally created by [Roger Pincombe](http://rogerpincombe.com/ribbon) (2011).

Provides both a **React Component** (`<Ribbon>`) and a **Web Component** (`<office-ribbon>`) sharing a single themeable CSS layer (8 Office themes, zero jQuery).

## Preview & Build

```bash
npm install
npm run dev
```

Open `http://localhost:5173/` to switch between the **React Component Demo** and the **Web Component Demo**.

Build library bundles (`dist/react.js`, `dist/web-component.js`, `dist/ribbon.css`):

```bash
npm run build
```

## Usage

### React

```jsx
import {
  Ribbon,
  RibbonBackstage,
  BackstageButton,
  RibbonTab,
  RibbonSection,
  RibbonButton,
} from 'office-ribbon-2010/react';
import 'office-ribbon-2010/styles.css';

<Ribbon title="My App" theme="blue">
  <RibbonBackstage title="File" sidebar={<BackstageButton title="Open" icon="..." />}>
    <p>Backstage content</p>
  </RibbonBackstage>
  <RibbonTab id="home" title="Home">
    <RibbonSection title="Actions">
      <RibbonButton id="run" title="Run" size="small" icon="..." onClick={() => {}} />
    </RibbonSection>
  </RibbonTab>
</Ribbon>;
```

### Web Component

```html
<link rel="stylesheet" href="office-ribbon-2010/styles.css" />
<script type="module" src="office-ribbon-2010/web-component"></script>

<office-ribbon title="My App" theme="blue">
  <div class="ribbon-tab" id="home">
    <span class="ribbon-title">Home</span>
    <div class="ribbon-section">
      <span class="section-title">Actions</span>
      <div class="ribbon-button ribbon-button-small" id="run">
        <span class="button-title">Run</span>
        <img class="ribbon-icon ribbon-normal" src="path/to/run.png" alt="" />
      </div>
    </div>
  </div>
</office-ribbon>
```

### Custom Themes

Built-in themes: `blue` (Word, default), `green` (Excel), `orange` (PowerPoint), `gold` (Outlook 2010), `purple` (OneNote), `teal` (Publisher), `magenta` (Access), and `red` (Classic Red). To add a custom theme, override the CSS variables in `src/styles/ribbon.css` under `[data-theme="your-theme"]`.

## License & Credits

- **License:** [MIT](LICENSE)
- **Original Author:** Roger Pincombe (2011) — [rogerpincombe.com/ribbon](http://rogerpincombe.com/ribbon)
- **Note:** Review Microsoft's Office UI licensing terms if using the Ribbon UX in commercial products.
