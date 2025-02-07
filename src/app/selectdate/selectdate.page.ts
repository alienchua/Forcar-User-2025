import { Component, OnInit } from '@angular/core';
import { ModalController, NavParams } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-selectdate',
  templateUrl: './selectdate.page.html',
  styleUrls: ['./selectdate.page.scss'],
  standalone: false
})
export class SelectdatePage implements OnInit {

  date = new Date().toISOString();

  constructor(private modalController: ModalController, private navparam: NavParams, private storage: Storage,
    private translate: TranslateService,) {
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
  ngOnInit() {
    this.date = this.navparam.get('date') || new Date().toISOString()
  }

  complete() {
    this.modalController.dismiss(this.date);
  }

  close(){
    this.modalController.dismiss()
  }

}