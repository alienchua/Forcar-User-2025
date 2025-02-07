import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import swal from 'sweetalert';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-setting',
  templateUrl: './setting.page.html',
  styleUrls: ['./setting.page.scss'],
  standalone: false
})
export class SettingPage implements OnInit {

  lang = 'en';
  old;
  constructor(public nav: NavController, public storage: Storage,

    private translate: TranslateService,) {
    // this.storage.create().then(() => {
      this.storage.get('lang').then(data => {

        if (data) {
          this.lang = data;
          this.old = data;
          translate.use(data);
        } else {
          this.translate.setDefaultLang('en');
          this.lang = 'en';
          this.old = 'en';
        }
      })
    // });
  }

  ngOnInit() {
  }

  action() {
    setTimeout(() => {
      if (this.lang != this.old) {
        swal({
          title: (this.lang == 'en' ? 'Confirmation' : this.lang == 'ms' ? 'Pengesahan' : '确认'),
          text: (this.lang == 'en' ? 'Are you sure to change language?' : this.lang == 'ms' ? 'Adakah anda pasti menukar bahasa?' : '是否确定更改语言'),
          closeOnEsc: false,
          closeOnClickOutside: false,
          buttons: (this.lang == 'zh' ? { 取消: true, 确定: true } : this.lang == 'ms' ? { Batal: true, Pasti: true } : { Cancel: true, Confirm: true })
        }).then(ans => {
          if (ans == 'Confirm' || ans == '确定' || ans == 'Pasti') {
            this.storage.set('lang', this.lang);
            // this.nav.pop();
            this.nav.navigateRoot('tabs/tab3');
            setTimeout(() => {
              window.location.reload();
            }, 500);
          } else {
            this.lang = (this.lang == 'zh' ? 'en' : 'zh')
            console.log('do nothing')
          }
        })
      }
    }, 100);

  }

  back() {
    this.nav.pop();
  }

}
