import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, NavController } from '@ionic/angular'; import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-forchannelnewslist',
  templateUrl: './forchannelnewslist.page.html',
  styleUrls: ['./forchannelnewslist.page.scss'],
  standalone: false
})
export class ForchannelnewslistPage implements OnInit {

  constructor(
    public router: IonRouterOutlet, private nav: NavController,
    private actroute: ActivatedRoute,
    private storage: Storage,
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
  photo = ''

  ngOnInit() {
    this.actroute.queryParams.subscribe(s => {
      this.info = JSON.parse(s.details)
      this.photo = this.info.photo[0]['name']
    })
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
    document.getElementById('link' + i).addEventListener('click', () => {
      this.opener(link)
    });
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }


}
