import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import Swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-forsupport',
  templateUrl: './forsupport.page.html',
  styleUrls: ['./forsupport.page.scss'],
  standalone: false
})
export class ForsupportPage implements OnInit {

  constructor(
    public router: IonRouterOutlet, private nav: NavController,
    private actRoute: ActivatedRoute, private storage: Storage,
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

  ngOnInit() {
  }

  gotowing() {
    this.nav.navigateForward('forsupporttowing')
  }

  gobattery() {
    // const Toast = Swal.mixin({
    //   toast: true,
    //   position: 'top',
    //   showConfirmButton: false,
    //   timer: 1500,
    //   timerProgressBar: true,
    // })

    // Toast.fire({
    //   icon: 'info',
    //   title: 'Coming Soon'
    // })
    this.nav.navigateForward('forsupportbattery')
  }

  gopromo() {
    this.nav.navigateForward('promotion')
  }

  gopromodetail(x) {
    this.nav.navigateForward('promo-details?id=' + x)
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

}
