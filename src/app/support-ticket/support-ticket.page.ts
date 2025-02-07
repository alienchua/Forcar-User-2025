import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, ModalController, NavController } from '@ionic/angular';
import { BentoService } from '../bento.service';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-support-ticket',
  templateUrl: './support-ticket.page.html',
  styleUrls: ['./support-ticket.page.scss'],
  standalone: false
})
export class SupportTicketPage implements OnInit {

  constructor(public bento: BentoService, private nav: NavController, private modalController: ModalController, public http: HttpClient, public actRoute: ActivatedRoute, public router: IonRouterOutlet,
    private translate: TranslateService,

    private storage: Storage) {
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

  tickets = [] as any;
  // cancreate = true;

  userid = "";

  ngOnInit() {

    this.actRoute.queryParams.subscribe(a => {

      this.userid = a['userid']

      this.http.post('https://api.forcar.com.my:3000/getsomesupports', { id: this.userid }).subscribe((s) => {

        this.tickets = (s['data']);

      });

    })

  }

  lengthof(x) {
    return x ? Object.keys(x || {}).length : 0
  }

  back() {
    // public router:IonRouterOutlet
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab3')
  }

  create() {
    this.nav.navigateForward('support-create?userid=' + this.userid);
  }

  async next(x) {
    this.nav.navigateForward('support-detail?id=' + x.support_id + '&userid=' + this.userid)
  }
}
