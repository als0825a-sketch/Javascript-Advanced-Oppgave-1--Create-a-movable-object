


class Keyboard {

	 disabled = false

	 noButtonsPressed() {
		return !this.up && !this.down && !this.left && !this.right
	}

	constructor() {
		document.addEventListener('keydown', e => {
			if (this.disabled) {

			}
			else if (e.code === 'ArrowUp' || e.code === 'KeyW') {
				this.up = true
				this.w = true
			}
			else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
				this.down = true
			}
			else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
				this.left = true
			}
			else if (e.code === 'ArrowRight' || e.code === 'KeyD') { //D funker kun med shift eller caps, Gjelder det hos andre?
				this.right = true
			}
			
		})

		document.addEventListener('keyup', e => {
			if (e.code === 'ArrowUp' || e.code === 'KeyW') {
				this.up = false
				this.w = false
			}
			else if (e.code === 'ArrowDown' || e.code === 'KeyS') {
				this.down = false
			}
			else if (e.code === 'ArrowLeft' || e.code === 'KeyA') {
				this.left = false
			}
			else if (e.code === 'ArrowRight' || e.code === 'KeyD') {
				this.right = false
			}
			
		})
	}
}


