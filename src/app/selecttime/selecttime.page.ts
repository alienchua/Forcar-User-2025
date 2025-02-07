import { Component, OnInit } from '@angular/core';
import { ModalController, NavParams } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-selecttime',
  templateUrl: './selecttime.page.html',
  styleUrls: ['./selecttime.page.scss'],
  standalone: false
})
export class SelecttimePage implements OnInit {

  date = new Date().toISOString();

  constructor(private modalController: ModalController, private navparam: NavParams,private storage: Storage,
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

    console.log(this.navparam.get('time'));
    
    this.date = this.navparam.get('time') || new Date().toISOString()
  }

  complete() {
    this.modalController.dismiss(this.date);
  }
}