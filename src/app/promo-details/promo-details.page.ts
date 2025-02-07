import { Component, OnInit } from '@angular/core';
import { IonRouterOutlet, NavController } from '@ionic/angular';

import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-promo-details',
  templateUrl: './promo-details.page.html',
  styleUrls: ['./promo-details.page.scss'],
  standalone: false
})
export class PromoDetailsPage implements OnInit {

  constructor(
    public router: IonRouterOutlet,
    private nav: NavController,
    private translate: TranslateService,
    private storage: Storage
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

  ngOnInit() {
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }
}
