import { Component, OnInit, ViewChild } from '@angular/core';
import { IonTabs, Platform } from '@ionic/angular';
import firebase from 'firebase';
import { ToastController, NavController } from '@ionic/angular';
import { FCM } from "@capacitor-community/fcm";
import { PushNotifications } from '@capacitor/push-notifications';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-tabs',
  templateUrl: 'tabs.page.html',
  styleUrls: ['tabs.page.scss'],
  standalone: false
})
export class TabsPage implements OnInit {
  @ViewChild('myTabs') tabs: IonTabs;

  constructor(
    private toastController: ToastController,
    private nav: NavController, private platform: Platform,
    
private translate: TranslateService,

private storage: Storage) { 
  // this.storage.create().then(() => {
    this.storage.get('lang').then(data => {
      
      if (data) {
        translate.use(data);
      }else{
        this.translate.setDefaultLang('en');
      }
    })
  // });
}
  nowtab = 'tab1'

  getSelectedTab(): void {
    this.nowtab = this.tabs.getSelected();
  }

  ngOnInit() {
    firebase.auth().onAuthStateChanged(a => {
      if (a) {
        PushNotifications.requestPermissions().then(result => {
          if (result.receive === 'granted') {
            FCM.subscribeTo({ topic: 'all' }).then(a => {
              console.log(a);
            });
            FCM.subscribeTo({ topic: a.uid });
            this.fcmNotification()
          } else {
            // Show some error
          }
        }).catch(err => {
          console.log(err)
        });
      }
    })

  }

  async presentToastWithOptions(header, msg, id, path) {

    const toast = await this.toastController.create({
      header: header,
      message: msg,
      position: 'top',
      duration: 3000,
      buttons: [
        {
          text: 'Go',
          handler: () => {
            this.nav.navigateForward(path);
          }
        }
      ]
    });
    toast.present();
  }

  fcmNotification() {
    // FCM.isAutoInitEnabled().then((r) => {
    //   console.log("Auto init is " + (r.enabled ? "enabled" : "disabled"));
    // });
    // FCM.on().subscribe(async data => {
    //   if (data.wasTapped) {
    //     setTimeout(() => {
    //       this.nav.navigateForward(data.path);
    //     }, 2000);
    //   }
    //   else {
    //     this.presentToastWithOptions(data.title, data.message, data.id, data.path)
    //   }
    // })
  }
}
