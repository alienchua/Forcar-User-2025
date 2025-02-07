import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-term-pp',
  templateUrl: './term-pp.page.html',
  styleUrls: ['./term-pp.page.scss'],
  standalone: false
})
export class TermPpPage implements OnInit {

  constructor(private nav: NavController, public router: IonRouterOutlet, private actRoute: ActivatedRoute,
    private translate: TranslateService,

    private storage: Storage) { 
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
  }


  back() {
    // public router:IonRouterOutlet
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab3')
  }
}
