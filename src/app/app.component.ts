import { Component } from '@angular/core';
import firebase from 'firebase';
import { firebaseConfig } from './app.firebase.config';
import Swal from 'sweetalert2';
import { Platform } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { NativeMarket } from "@capacitor-community/native-market";
import { FcmService } from './fcm.service';
import { environment } from 'src/environments/environment';

@Component({
  selector: 'app-root',
  templateUrl: 'app.component.html',
  styleUrls: ['app.component.scss'],
  standalone: false
})

// # Set android version only
// capacitor-set-version set:android -v 1.1.1 -b 100 ./my-app

// # Set ios version only
// capacitor-set-version set:ios -v 1.1.1 -b 100 ./my-app

export class AppComponent {


  version_appstore = '040123';

  constructor(private platform: Platform, private storage: Storage, private fcm: FcmService) {
    this.storage.create();
    firebase.initializeApp(firebaseConfig)
    this.fcm.setupSocketConnection();
    // https://forcar.page.link/6BG2

    firebase.database().ref('versions').on('value', data => {


console.log(this.version_appstore)
console.log(this.platform.is('ios') ? "ios" : "md")

      if (data.val()['Appstore']['User'][this.platform.is('ios') ? "ios" : "md"][this.version_appstore]) {
        console.log('good App version')
      } else {
        console.log('bad App version')
        // this.nav.navigateRoot('update', { animationDirection: 'forward' });
        Swal.fire({
          heightAuto: false,
          allowOutsideClick: false,
          title: 'Update App',
          text: 'Please update your app to the latest version',
          icon: 'warning',
         
        }).then(res => {
          if (res) {
            NativeMarket.openStoreListing({
              appId: this.platform.is('ios') ? "id1606082507" : 'com.forcar.user'
            });
          }
        })
      }
    })

    this.storage.get('lang').then(async data => {
      if (!data) {
        await this.storage.set('lang', 'en')
      }
    })

    if (environment.production) {
      console.log = () => { };
    }
  }

}
