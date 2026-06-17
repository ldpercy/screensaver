//
//	form.js
//

import { FormBase } from "../screensaver-base.js";

class PolygonForm extends FormBase {

	init() {
		super.init();
		console.debug(this);
	}


	get html() {
		const result = `
			<label for="input-screensaver-preset"><h3>Preset</h3></label>
			<select name="preset" id="input-screensaver-preset">
				<!-- <option>-</option> -->
				<option value="nonagon">nonagon</option>
				<option value="diPentagram">di-pentagram</option>
				<option value="diHeptagram" selected>di-heptagram</option>
				<option value="triHeptadecagram">tri-heptadecagram</option>
			</select>

			<label for="input-sides">sides</label>
			<input id="input-sides" type="number" name="sides" title="sides" min="1" value="7"/>

			<label for="input-pointStep">point step</label>
			<input id="input-pointStep" type="number" name="pointStep" title="pointStep" value="3"/>

			<label for="input-startDivision">start division</label>
			<input id="input-startDivision" type="number" name="startDivision" title="startDivision" value="1">

			<label for="input-radius">radius</label>
			<input id="input-radius" type="number" name="radius" title="radius" value="1000" list="datalist-radius"/>
			<datalist id="datalist-radius">
				<option>100</option>
				<option>200</option>
				<option>500</option>
				<option>1000</option>
				<option>1200</option>
				<option>1500</option>
				<option>2000</option>
				<option>5000</option>
			</datalist>

			<label for="input-copies"><h3>copies</h3></label>
			<input id="input-copies" type="number" name="copies" title="copies" min="0" value="2" >

			<label for="input-copyOffset">copy offset</label>
			<input id="input-copyOffset" type="number" name="copyOffset" title="copyOffset" value="2">

			<label for="input-copyPaths">copy paths</label>
			<select id="input-copyPaths" name="copyPaths" size="2">
				<option value="combined">combined</option>
				<option value="separate" selected>separate</option>
			</select>

			<input type="hidden" id="input-coordinates" name="coordinates" value="absolute">
			<input type="hidden" id="input-decimalPlaces" name="decimalPlaces" value="0">
		`;
		return result;
	}


	/*
		<label for="input-coordinates"><h3>coordinates</h3></label>
		<select id="input-coordinates" name="coordinates" size="2">
			<option value="absolute" selected>absolute</option>
			<option value="relative">relative</option>
		</select>
		<label for="input-decimalPlaces">decimal places</label>
		<input id="input-decimalPlaces" type="number" name="decimalPlaces" title="sides" min="0" value="0" max="9"/>
	*/


	//
	//	Polygon setting accessors
	//


	/**	@returns {number}	*/
	get sides() {
		return parseInt(this.form.sides.value);
	}

	/**	@param {number} sides	*/
	set sides(sides) {
		this.form.sides.value = Math.round(sides);
	}


	/**	@returns {number}	*/
	get pointStep() {
		return parseInt(this.form.pointStep.value);
	}

	/**	@param {number} pointStep	*/
	set pointStep(pointStep) {
		this.form.pointStep.value = Math.round(pointStep);
	}


	/**	@returns {number}	*/
	get startDivision() {
		return parseInt(this.form.startDivision.value);
	}

	/**	@param {number} startDivision	*/
	set startDivision(startDivision) {
		this.form.startDivision.value = Math.round(startDivision);
	}


	/**	@returns {number}	*/
	get radius() {
		return parseInt(this.form.radius.value);
	}

	/**	@param {number} radius	*/
	set radius(radius) {
		this.form.radius.value = Math.round(radius);
	}


	/**	@returns {number}	*/
	get copies() {
		return parseInt(this.form.copies.value);
	}

	/**	@param {number} copies	*/
	set copies(copies) {
		this.form.copies.value = Math.round(copies);
	}


	/**	@returns {number}	*/
	get copyOffset() {
		return parseInt(this.form.copyOffset.value);
	}

	/**	@param {number} copyOffset	*/
	set copyOffset(copyOffset) {
		this.form.copyOffset.value = Math.round(copyOffset);
	}


	/**	@returns {string}	*/
	get copyPaths() {
		return this.form.copyPaths.value;
	}

	/**	@param {string} copyPaths	*/
	set copyPaths(copyPaths) {
		this.form.copyPaths.value = copyPaths;
	}


	/**	@returns {string}	*/
	get coordinates() {
		return this.form.coordinates.value;
	}

	/**	@param {string} coordinates	*/
	set coordinates(coordinates) {
		this.form.coordinates.value = coordinates;
	}


	/** @returns {number}	*/
	get decimalPlaces() {
		return parseInt(this.form.decimalPlaces.value);
	}

	/** @param {number} decimalPlaces	*/
	set decimalPlaces(decimalPlaces) {
		this.form.decimalPlaces.value = Math.round(decimalPlaces);
	}







}/* PolygonForm */


export const form = new PolygonForm();
