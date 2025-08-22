import { Component } from '@angular/core';
import { IonicModule } from '@ionic/angular';
import { addIcons } from 'ionicons';
import { document, colorPalette, globe, chevronUpCircle, send } from 'ionicons/icons';

@Component({
	selector: 'app-root',
	standalone: true,
	imports: [IonicModule],
	template: `<ion-app><ion-router-outlet></ion-router-outlet></ion-app>`,
})
export class AppComponent {
	constructor() {
		addIcons({ document, colorPalette, globe, chevronUpCircle, send });
	}
}
