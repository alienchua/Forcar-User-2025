import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, ModalController, NavController, NavParams, Platform } from '@ionic/angular';
import { BentoService } from '../bento.service';

@Component({
  selector: 'app-support-detail',
  templateUrl: './support-detail.page.html',
  styleUrls: ['./support-detail.page.scss'],
  standalone: false
})
export class SupportDetailPage implements OnInit {

  constructor(private actRoute: ActivatedRoute, public nav: NavController,
    private platform: Platform, public bento: BentoService, public http: HttpClient, public router: IonRouterOutlet, private storage: Storage,
    private translate: TranslateService,) {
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

  item = [] as any;

  widtherget() {
    return this.platform.width();
  }

  highlightphoto;
  close2 = false;
  start = false;

  closeslide() {
    this.close2 = this.close2 == false ? true : false;
  }

  presser(x) {
    this.highlightphoto = x;
    this.close2 = true;
  }

  rounder(x) {
    return Math.floor(x);
  }

  userid = "";
  id = "";

  ngOnInit() {
    this.actRoute.queryParams.subscribe(b => {

      this.id = b['id'];
      this.userid = b['userid'];

      this.http.post('https://api.forcar.com.my:3000/getsupports', { id: this.id }).subscribe((s) => {


        this.item = (s['data']);
        // this.item.photo = this.item.photo ? JSON.parse(this.item.photo) : [];
      });

    })
  }

  lengthof(x) {
    return x ? Object.keys(x).length : 0;
  }

  back() {
    // public router:IonRouterOutlet
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('support-ticket?userid=' + this.userid)
  }

}
