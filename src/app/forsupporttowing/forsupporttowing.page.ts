import { Component, OnInit } from '@angular/core';
import { IonRouterOutlet, NavController } from '@ionic/angular'; import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-forsupporttowing',
  templateUrl: './forsupporttowing.page.html',
  styleUrls: ['./forsupporttowing.page.scss'],
  standalone: false
})
export class ForsupporttowingPage implements OnInit {

  constructor(
    public router: IonRouterOutlet, private nav: NavController, private storage: Storage,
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
  ngOnInit() {
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

}
