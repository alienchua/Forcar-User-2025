import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { IonRouterOutlet, NavController } from '@ionic/angular';

@Component({
  selector: 'app-forchannel',
  templateUrl: './forchannel.page.html',
  styleUrls: ['./forchannel.page.scss'],
  standalone: false
})
export class ForchannelPage implements OnInit {

  constructor(
    private nav: NavController,
    private http: HttpClient,
    public router: IonRouterOutlet,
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

  channel = [] as any;
  filter = ['All', 'Products', 'Services', 'Marketplace', 'Lorem', 'Ipsum'];
  category = 'All';
  keyword = '';
  newsarr = [];
  page: number = 1;

  ngOnInit() {
    this.http.get('https://api.forcar.com.my:3000/selecttruechannal').subscribe(s => {
      console.log(s['data'])
      this.channel = s['data'];
    })

    this.http.get('https://api.forcar.com.my:3000/selecttruenews').subscribe(f => {
      this.newsarr = f['data']
      console.log(this.newsarr)
      // console.log(f)
    })
  }

  slideChanged(slides) {
    console.log("slide changed.");
    slides.startAutoplay()
  }

  filtererBar(x) {
    this.category = x
  }

  filterer(x) {
    return x ? x.filter(a => (((a['name'] || '')).toLowerCase()).includes(this.keyword.toLowerCase())) : []
  }

  todetails(x) {
    this.nav.navigateForward('forchanneldetails?id=' + x.channel_id)
  }

  newstodetails(x) {

    this.nav.navigateForward(['forchannelnewslist'], {
      queryParams: {
        details: JSON.stringify(x)
      }
    })
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }
}
