Scheme-colour bug
=================

```
2026-12-01		bug
```

I have this bit of awesome in the main css:
```css
	--html-background: var(--scheme-colour);

	/* ... */

	--scheme-colour: var(--html-background);
```

It's not generating free energy unfortunately, but it affects the ui-panel on the initial load.
Sort something out.

