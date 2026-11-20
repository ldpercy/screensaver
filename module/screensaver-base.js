
export class ScreensaverBase {

	constructor(){
		//console.log('Screensaver constructor')
	}

	init() {
		/** @type {HTMLFormElement} */
		this.form = document.forms['moduleSettings'];
	}

	update() {}
	unload() {}


	settingChange() {
		//send signal to screensaver that it's parameters have changed
	}

	/** @returns {string} */
	getForm() {
		return this.form.html;
	}

}/* ScreensaverBase */



export class FormBase {


	constructor(){
		//console.log('Screensaver constructor')
	}

	init() {
		this.form = document.forms['moduleSettings'];
	}

	/** @returns {string} */
	getForm() {
		return '';
	}


}/* FormBase */

