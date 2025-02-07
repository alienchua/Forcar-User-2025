import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-forcardetail-rating',
  templateUrl: './forcardetail-rating.page.html',
  styleUrls: ['./forcardetail-rating.page.scss'],
  standalone: false
})
export class ForcardetailRatingPage implements OnInit {

  logs = [] as any;

  constructor(
    public router: IonRouterOutlet,
    public nav: NavController,
    public http: HttpClient,
    public actRoute: ActivatedRoute, private translate: TranslateService,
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

  vendor = [] as any

  arrayer(x) {
    let arr = new Array(x);
    return arr;
  }

  ngOnInit() {
    this.actRoute.queryParams.subscribe(a => {
      this.http.post('https://api.forcar.com.my:3000/getvendor', {
        id: a.id
      }).subscribe(f => {
        console.log(f);
        this.vendor = f['data']
      })

      this.http.post('https://api.forcar.com.my:3000/getrating', { id: a.id }).subscribe(q => {
        this.logs = q['data'].sort(a => a['feedback']);
        console.log(this.logs);
      })
    });
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

  rating_counter(x) {
    return ((eval('this.vendor.star' + x) / this.vendor.rating_count) * 100)
  }
}
