import { Component, OnInit } from '@angular/core';
import { IonRouterOutlet, NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-promotion',
  templateUrl: './promotion.page.html',
  styleUrls: ['./promotion.page.scss'],
  standalone: false
})
export class PromotionPage implements OnInit {

  constructor(
    public router: IonRouterOutlet,
    private nav: NavController, private http: HttpClient, private storage: Storage, private translate: TranslateService,) {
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
  page: number = 1;
  newsarr = [];
  ngOnInit() {
    this.http.get('https://api.forcar.com.my:3000/selecttruenews').subscribe(f => {
      this.newsarr = f['data'];
    })

  }

  godetails(x) {
    this.nav.navigateForward(['forchannelnewslist'], { queryParams: { details: JSON.stringify(x) } })
    // this.nav.navigateForward('promo-details?id=' + x )
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }
}
