import { Component, OnInit } from '@angular/core';
import { ModalController, NavParams } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-selector',
  templateUrl: './selector.page.html',
  styleUrls: ['./selector.page.scss'],
  standalone: false
})
export class SelectorPage implements OnInit {

  constructor(
    private modalController: ModalController,
    private navparam: NavParams,
    private storage: Storage,

    private translate: TranslateService,
  ) {
    // this.storage.create().then(() => {
    this.storage.get('lang').then(data => {

      if (data) {
        translate.use(data);
      } else {
        this.translate.setDefaultLang('en');
      }
    })
    // });
  }
  array = [] as any;
  keyword = '';
  isbrand: boolean;

  ngOnInit() {
    if (this.isbrand) {
      this.array = this.navparam.get('array').sort((a, b) => {
        if (a < b) {
          return -1;
        }
        if (a > b) {
          return 1;
        }
        return 0;
      });

      if (this.array.indexOf("Others") == -1) {
        this.array.push('Others')
      }

    } else {
      this.array = this.navparam.get('array').sort((a, b) => {
        if (a.name < b.name) {
          return -1;
        }
        if (a.name > b.name) {
          return 1;
        }
        return 0;
      });
    }
  }

  filter(x) {
    return x.filter(a => ((a['name'] || '').toLowerCase()).includes(this.keyword.toLowerCase()));
  }

  filterBrand(x) {
    return x.filter(a => ((a || '').toLowerCase()).includes(this.keyword.toLowerCase()));
  }

  done(x) {
    this.modalController.dismiss({
      value: x
    });
  }


  back() {
    this.modalController.dismiss();
  }

}
