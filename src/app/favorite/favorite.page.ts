import { Storage } from '@ionic/storage';
import { Component } from '@angular/core';
import { NavController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-favorite',
  templateUrl: './favorite.page.html',
  styleUrls: ['./favorite.page.scss'],
  standalone: false
})
export class FavoritePage {

  constructor(
    public nav: NavController,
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

  firstLoad = false;
  ionViewDidEnter() {
    setTimeout(() => {
      this.firstLoad = true;
    }, 1000);
  }


  dataer() {

  }
}
