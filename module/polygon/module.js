import { HTMLApp } from "../../[html-common]/module/HTMLApp.js";
import { ScreensaverBase } from "../screensaver-base.js";
import * as geometry from "../../app/geometry.module.js";

import { form } from './form.js';
import * as polygonPreset from "./polygon-preset.js";






class PolygonScreensaver extends ScreensaverBase {

	constructor() {
		super();
		//console.log('PolygonScreensaver constructor');
	}/* constructor */


	eventListeners = [
		{
			query: '#input-screensaver-preset',
			type: 'change',
			listener: (event)=> { this.loadPreset(event.target.value) }
		},
	];


	elementMap = {
		// radius			: 'input-radius',
		// sides			: 'input-sides',
		// pointStep		: 'input-pointStep',
		// startDivision	: 'input-startDivision',
		// copies			: 'input-copies',
		// copyOffset		: 'input-copyOffset',
		// copyPaths		: 'input-copyPaths',
		// coordinates		: 'input-coordinates',
		// decimalPlaces	: 'input-decimalPlaces',
	};


	init() {
		this.element = HTMLApp.buildElementMap(document, this.elementMap);
		super.init();
		form.init();
		HTMLApp.addEventListeners(this.eventListeners, this);
		this.redraw();
	}

	getFormHTML() {
		return form.html;
	}


	settingChange() {
		this.redraw();
	}



	redraw() {
		//console.debug('polygon.redraw', this.element);

		const polygonGroup = this.getPolygonPath(
			form.sides,
			form.pointStep,
			form.startDivision,
			form.radius,
			form.copies,
			form.copyOffset,
			form.copyPaths,
			form.coordinates,
		);

		//console.log(starPath);
		document.getElementById('screensaver-group').innerHTML = polygonGroup;
	}/* redraw */



	/** getPolygonPath
	 * TODO: this all needs to be converted over to planar space & angle objects
	 *
	 * @param {number} sides
	 * @param {number} pointStep
	 * @param {number} startDivision
	 * @param {number} radius
	 * @param {number} copies
	 * @param {number} copyOffset
	 * @param {string} copyPaths
	 * @param {string} coordinates
	 */
	getPolygonPath(
			sides, 				// how many sides the polygon has
			pointStep, 			// how many divisions to the next vertex
			startDivision,		// integer divisions of the base angle to the start of the polygon
			radius,				// radius of points
			copies, 			// number of copies of the polygon to draw
			copyOffset,			// integer divisions of the base angle between the copies
			copyPaths,			// combined or separate svg paths
			coordinates,		// absolute or relative
		) {
		//console.debug(arguments);
		let result = '';
		let path = '';
		let x = 0, y = 0;

		const mainAngle = (2 * Math.PI) / sides;

		const startAngle = mainAngle/startDivision;

		let pointRadians = startAngle;
		let lastPoint = new geometry.Point(0,0);
		for (let c=0; c < copies; c++) {

			pointRadians += mainAngle/copyOffset;

			let degrees = c * (360/copies);

			for (let i=0; i <= sides; i++)
			{
				pointRadians += mainAngle * pointStep;

				const p = new geometry.PolarPoint(pointRadians, radius).toPoint();

				if (coordinates === 'relative') {

					x = p.x - lastPoint.x;
					y = p.y - lastPoint.y;

					path  += (i===0) ? `m${this.round(x)},${this.round(y)} ` : `l${this.round(x)},${this.round(y)} `;
					lastPoint = p;

				} else {
					x = p.x;
					y = p.y;
					//console.log(i,Math.round(degrees(pointRadians)),x,y);

					path  += (i===0) ? `M${this.round(x)},${this.round(y)} ` : `L${this.round(x)},${this.round(y)} `;
				}
			}// for i

			if (copyPaths === 'separate') {
				result += `<path d="${path} z" style="--degrees:${degrees};--sibling-index:${c+1};--sibling-count:${copies}; "/>`;
				lastPoint = new geometry.Point(0,0);
				path = '';
			}
			else {
				path += ` Z `;
			}
		}// for c

		if (copyPaths === 'combined') {
			result = `<path d="${path} z" style="--degrees:0"/>`;
		}

		return result;
	}/* getPolygonPath */








	loadPreset(presetName) {

		const preset  = polygonPreset[presetName];

		console.log('loadPreset', presetName, preset );

		if (preset) {
			for (let key in preset.polygon) {
				form[key] = preset.polygon[key];
			}

			for (let key in preset.style) {
				form[key] = preset.style[key];
			}
		}

		this.redraw();

	}


	/** round
	 * @param {number} number
	 * @param {number} decimalPlaces
	 * @return {string}
	 */
	round(number, decimalPlaces = form.decimalPlaces) {
		return number.toFixed(decimalPlaces);
	}




}/* PolygonScreensaver */





export const instance = new PolygonScreensaver();
