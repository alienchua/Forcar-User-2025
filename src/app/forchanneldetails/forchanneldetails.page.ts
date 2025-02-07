import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-forchanneldetails',
  templateUrl: './forchanneldetails.page.html',
  styleUrls: ['./forchanneldetails.page.scss'],
  standalone: false
})
export class ForchanneldetailsPage implements OnInit {

  constructor(
    private nav: NavController,
    private actroute: ActivatedRoute,
    public router: IonRouterOutlet,
    private storage: Storage,
    private http: HttpClient,
    private translate: TranslateService,
  ) {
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

  info = [] as any

  ngOnInit() {

    this.actroute.queryParams.subscribe(s => {

      this.http.post('https://api.forcar.com.my:3000/getchannel', { id: s.id }).subscribe(f => {
        this.info = f['data'];
      })
    })
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

  opener(x) {
    window.open(x, '_system')
  }

  checklink(x, i) {
    var text: string = x;
    const linkRegex = /(https?:\/\/[^\s]+)|(www\.[^\s]+)/g;
    let match: RegExpExecArray | null;
    var link = '';
    while (match = linkRegex.exec(text)) {
      link = match[1];
    }
    text = text.replace(link, `<span style='text-decoration: underline; color: #0db4f6' id='linker` + i + `'>` + link + `</span>`);
    document.getElementById('link' + i).innerHTML = text;
    document.getElementById('linker' + i).addEventListener('click', () => {
      this.opener(link)
    });
  }
}
