# Resume PDF Placement

Place your real resume PDF here with the exact filename:

```text
Sneha-Jangra-Resume.pdf
```

Full path from the project root:

```text
public/resume/Sneha-Jangra-Resume.pdf
```

Then open `src/data/profile.ts` and change:

```ts
hasResumePdf: false,
```

to:

```ts
hasResumePdf: true,
```

Once enabled, every **Resume** button on the site will open and download `/resume/Sneha-Jangra-Resume.pdf` directly.
