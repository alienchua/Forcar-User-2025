import { Component, OnInit } from '@angular/core';
import { IonRouterOutlet, NavController } from '@ionic/angular'; import { Storage } from '@ionic/storage';
import { SafariViewController } from '@awesome-cordova-plugins/safari-view-controller/ngx';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-insurance',
  templateUrl: './insurance.page.html',
  styleUrls: ['./insurance.page.scss'],
  standalone: false
})
export class InsurancePage implements OnInit {

  constructor(public router: IonRouterOutlet,
    private nav: NavController, private safariViewController: SafariViewController, private storage: Storage,
    private translate: TranslateService,) {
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

  array = [
    {
      name: 'Kurnia Car Insurance',
      link: 'https://online.kurnia.com/portal/motorcar/D7A5AF0166BA862D3C7FE932A9F67C87',
      photo: 'https://www.policystreet.com/wp-content/uploads/kurnia-min.png',
    }, {
      name: 'AmAssurance',
      link: 'https://online.amassurance.com.my/amg/authenticate/loginhome.do?accountCode=D7A5AF0166BA862D1E552DE7F908CFC8&classStr=product',
      photo: 'https://media-exp1.licdn.com/dms/image/C4E0BAQFtuo2AOcKkkw/company-logo_200_200/0/1519893135021?e=2147483647&v=beta&t=bb0cUT_sqTpYchLtBmPZKjaods_hZImaJL6iHYj_JY0',
    },
  ]
  ngOnInit() {
  }

  open(x) {
    this.safariViewController.isAvailable()
      .then((available: boolean) => {
        if (available) {
          this.safariViewController.show({
            url: x,
            transition: 'curl',
            enterReaderModeIfAvailable: true,
          })
            .subscribe((result: any) => {
              if (result.event === 'opened') console.log('Opened');
              else if (result.event === 'loaded') console.log('Loaded');
              else if (result.event === 'closed') console.log('Closed');
            },
              (error: any) => window.open(x)
            );
        } else {
          window.open(x);
        }
      }
      ).catch(a => {
        window.open(x);
      });
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

}
