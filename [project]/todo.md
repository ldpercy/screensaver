Task
====



Bugs 🐞
-------

* `css`		[scheme-colour bug](<🐞 - Scheme-colour bug.md>)
* `css`		info backdrop blur is not working in this app for some reason
* `firefox` sometimes movements aren't animating in firefox - adding more elements actually sometimes helps, it might discard an animation it can't compute in time???


Todo
----

* `foldout`		still not working as desired
* `polygon`		fixed the 'combined' path selection, but slow in chrome with even-odd for some reason
* `app/main`	add beat recorder and or syncer on certain keystrokes
* `app/main`	add BPM input as alternative to interval ms
* `app/module`	element persistence on module change - see if new module can clean up previous one?
* `app`			sync animation start with main update interval start
* `app`			get testing mode going properly
* `module`		add testing module
* `bezier`		show control points and lines
* `css`			Style overrides with custom stylesheets
* `firefox`		if selected, dash animations still run even if stroke-dash is off - need to add this to pause
* `module`		screen savers that include style setting presets
* `maths/js`	Seeded random numbers
* `css/svg`		Separate fill/stroke animations for different elements
* `layout`		Move grid out of main svg screensaver element
* `module`		Have random point selection reactive to the bounding boxes of already-present elements
* `css/html`	3d warps and rotates for the main screeensaver drawing area, even multiiple drawing areas
* `css`			Colour-cycling for elements
* `ui`			Option to hide the ui forms while playing
* `app`			Save playing/paused animation state in storage so it persists between reloads
* `app`			Add some sort of settings export to save as presets
* `app`			Preserve settings on module change, so changing back takes you to the previous state rather than defaults
* `svg`			Just about exhausted stroke animation ideas, try other path techniques such as text
* `svg`			Need to figure out the size of the current view port (?terminology) to use for random inputs (nb using vw and vh units kinda works but sometimes doesn't animate/transition)
* `css`			Figure out how to abstract movement styles
* `css/svg`		Movement based on fixed space/grid or the viewport space
* `module`		html-only screensavers (non-svg), & hybrid html>svg / svg>html
* `app`			shared/common properties between screensavers
* Add option to turn on/off the sibling colour divisions



In progress
-----------

* `bezier` Have a way to smoothly close cubic bezier curves - see if it can be done for quadratics as well
* Non-black dark background to help some of blend-modes.
	* Have added this, but still questions about where exactly blend-mode needs to be applied;
	* also some rendering diffs between ff and chr for these.


Done
----
* `css`				sibling-index() & sibling-count() are baseline now (ff added it a version or two back in Aug i think), so have removed the manual property calcs
* `html-common`		Update to v0.4 for project data
* `html-common`		Update to  v0.3 for common app styles
* color-scheme switching bug in chrome fixed
* `app` Animations are auto paused when the page loses focus (document.visibilityState / document.visibilityChange)
* `css` Added pause/running for key-frame animations to the main play pause control
* `app` Centralised the settings for interval and transition timing; added some experimental multipliers for animation and transition
* Added kbd `.` to step though one update at a time
* Fixed the dumb code in the line movers
* Add state indication to the play/pause button
* Add stroke colour and opacity settings
* Separate dash & animate switches
* Add info dialog
* Scheme switching back online
