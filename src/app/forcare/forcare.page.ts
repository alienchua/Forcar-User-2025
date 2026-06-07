import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ViewChild } from '@angular/core';
import { IonRouterOutlet, NavController } from '@ionic/angular';
import { Geolocation } from '@capacitor/geolocation';
import firebase from 'firebase';
import { IonInfiniteScroll, ToastController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';
// NSLocationAlwaysUsageDescription (Privacy - Location Always Usage Description)
// NSLocationWhenInUseUsageDescription (Privacy - Location When In Use Usage Description)

@Component({
  selector: 'app-forcare',
  templateUrl: './forcare.page.html',
  styleUrls: ['./forcare.page.scss'],
  standalone: false
})
export class ForcarePage implements OnInit {
  @ViewChild(IonInfiniteScroll) infiniteScroll: IonInfiniteScroll;
  
  constructor(
    private nav: NavController,
    private http: HttpClient,
    public router: IonRouterOutlet,
    private storage: Storage,
    private translate: TranslateService,
    private toastController: ToastController
  ) {
    // this.storage.create().then(() => {

    this.storage.get('lang').then(data => {
      this.langSvc = data
      if (data) {
        translate.use(data);
      } else {
        this.translate.setDefaultLang('en');
      }
    })

    // });
  }
  toDisplay = [] as any;
  vendors = [] as any
  vendors2 = [] as any
  distancer = { latitude: 0, longitude: 0 } as any;
  user = {} as any;
  user_id = '';
  saved = [] as any;
  select = 1;
  loaded = false;
  page: number = 1;
  avaiableServices = [] as any;
  langSvc;

  async ngOnInit() {

    firebase.auth().onAuthStateChanged(async s => {
      if (s) {
        this.user_id = s.uid;
        this.http.post('https://api.forcar.com.my:3000/getuser', { id: this.user_id }).subscribe(f => {
          this.user = f['data']
        })

        this.dataer()

        try {
          const geo = await Geolocation.checkPermissions();
          if (geo.location == 'denied' || geo.coarseLocation == 'denied') {
            this.distancer = { latitude: 0, longitude: 0 }
            this.dataer();
            Geolocation.requestPermissions();
            this.presentToast(this.translate.instant('locale.To view merchants around you, please turn on and allow FORCAR access to your location'))
          } else if (geo.location == 'granted' || geo.coarseLocation == 'granted') {
            Geolocation.getCurrentPosition().then(located => {
              this.distancer = located.coords;
              this.dataer()
            })
          } else {
            this.distancer = { latitude: 0, longitude: 0 }
            this.dataer();
            Geolocation.requestPermissions();
            this.presentToast(this.translate.instant('locale.To view merchants around you, please turn on and allow FORCAR access to your location'))
          }
        } catch (error) {
          this.distancer = { latitude: 0, longitude: 0 }
          this.dataer();
          Geolocation.requestPermissions();
          this.presentToast(this.translate.instant('locale.To view merchants around you, please turn on and allow FORCAR access to your location'))
        }
      }

    })

    firebase.database().ref('/services').once('value', async data => {
      this.avaiableServices = Object.values(await data.val()).sort((a, b) => {
        if (a['en'] < b['en']) {
          return -1;
        }
        if (a['en'] > b['en']) {
          return 1;
        }
        return 0;
      });
    })
  }

  ionViewWillEnter() {
    if (this.user_id) {
      this.http.post('https://api.forcar.com.my:3000/getusersaved', { id: this.user_id }).subscribe(f => {
        this.user['saved'] = f['data']['saved'];
      })
    }
  }

  imageParser(x) {
    if (JSON.parse(x).length) {
      return JSON.parse(x)[0]['name'] || 'assets/emptygarage.jpg';
    } else {
      return 'assets/emptygarage.jpg';
    }

  }

  dataer() {
    this.http.post('https://api.forcar.com.my:3000/get30vendor',
      { length: 0, latitude: this.distancer.latitude, longitude: this.distancer.longitude, keyword: '' , id :  this.user_id }).subscribe(async f => {
        this.vendors = [...f['normal'].concat(f['warranty'])];
        this.toDisplay = await this.vendors;
        this.loaded = true;
        this.filtered()
      })
  }

  checkimageloaded(x){
    console.log(x)
  }

  favorcheck(x) {
    return this.lengthof(this.user) ? (this.user['saved'] || []).some(a => a == x) : false;
  }

  lengthof(x) {
    return x ? Object.keys(x).length : 0;
  }

  calcdis(x1, y1, x2, y2) {
    x1 = this.distancer.latitude
    y1 = this.distancer.longitude

    if (x2 && y2) {
      if ((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) < 1000) {
        return Math.round((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000 / 50) * 50).toString() + ' m';
      }
      else if ((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) >= 1000 &&
        (Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) < 100000) {
        return ((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) / 1000).toFixed(1) + ' km';
      } else {
        return '> 100 km';
      }
    } else {
      return 'N/A';
    }

  }

  sortby;
  merchanty = 'Preferred' ;
  services = [];
  filtered() {
    this.toDisplay = (this.vendors || []).filter(a => {
      return (this.merchanty == 'Preferred' ? a.verified == true : this.merchanty == 'Favorite' ? (this.user['saved'] || []).some(b => b == a['id']) : a)
    }).sort((c, d) => {
      return (this.sortby == 'Ratings' ? d.rating - c.rating : c - d)
    }).filter(e => {
      return (this.services.length > 0 ? (this.services || []).some(f => {
        return (e.services || []).includes(f.id);
      }) : e)
    }) || this.vendors;
    this.page = 1;
  }

  calcdis2(x1, y1, x2, y2) {
    x1 = this.distancer.latitude
    y1 = this.distancer.longitude
    return ((Math.sqrt((y2 - y1) * (y2 - y1) + (x2 - x1) * (x2 - x1)) * 111 * 1000) / 1000);
  }

  handleInput(e) {
    if (this.page != 1) this.page = 1;
    const query = e.target.value.toLowerCase();
    this.toDisplay = this.vendors.filter((d) => d.workshop_name.toLowerCase().indexOf(query) > -1);
  }

  toDetails(x) {
    this.nav.navigateForward('forcaredetails?id=' + x.id)
  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1')
  }

  async presentToast(x) {
    const toast = await this.toastController.create({
      message: x,
      duration: 4000,
      position: 'top',
      color: 'primary'
    });

    await toast.present();
  }

}
