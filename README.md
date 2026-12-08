# Edit / Delete Button UI Upgrade — Runnable Project

Recreation of the uploaded **“EDIT / DELETE BUTTON UI UPGRADE — HTML | CSS”** video.

## Video design recreated

### Basic Button UI
- Blue Edit button with pencil icon.
- Red Delete button with trash icon.
- Compact rectangular buttons with slight hover lift.

### Premium Button UI
- Blue Edit and red Delete pill-shaped buttons.
- White line icons and bold labels.
- Glossy liquid/shine overlay.
- Smooth hover animation, lift and shadow.
- Click feedback toast for Edit and Delete.

## Readable source code transcribed from the video

### HTML (visible portion)

```html
<article class="panel premium-panel">
  <div class="premium-actions">
    <button class="gooey-btn edit" type="button">
      <span class="gooey-liquid"></span>
      <span class="gooey-icon"></span>
      <span class="gooey-label">Edit</span>
    </button>
    <button class="gooey-btn delete" type="button">
      <span class="gooey-liquid"></span>
      <span class="gooey-icon"></span>
      <span class="gooey-label">Delete</span>
    </button>
  </div>
</article>
```

### CSS (readable portions)

```css
.gooey-btn {
  --button-color: var(--blue);
  --button-light: var(--blue-light);
}

.gooey-btn:hover .gooey-liquid::before {
  animation: liquid-pill .55s
    cubic-bezier(.22, 1, .36, 1) forwards;
}

.gooey-btn:hover .gooey-icon {
  transform: scale(1);
}

@keyframes liquid-pill {
  0% { clip-path: inset(0 0 0 0 round 50px); }
  100% { clip-path: inset(0 0 0 60px round 50px); }
}
```

## Run locally

No dependencies or build step required.

1. Extract the ZIP.
2. Open `index.html` in a modern browser.

Optional local server:

```bash
python3 -m http.server 8000
```

Then open `http://localhost:8000`.

## Project structure

```text
edit-delete-button-ui-upgrade-project/
├── index.html
├── README.md
├── css/
│   └── styles.css
└── js/
    └── app.js
```

## Accuracy note

The readable HTML and CSS snippets are transcribed from the video. The complete styling, icons,
responsive behavior and click feedback are reconstructed to make a working project. This is not
a byte-for-byte extraction of the creator's full original source.
