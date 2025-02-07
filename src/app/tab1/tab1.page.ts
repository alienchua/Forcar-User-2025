import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';
import { Geolocation } from '@capacitor/geolocation';
import { HttpClient } from '@angular/common/http';
import { Component, ElementRef, OnInit, ViewChild } from '@angular/core';
import { ActivatedRoute, NavigationExtras } from '@angular/router';
import { NavController } from '@ionic/angular';
import firebase from 'firebase';
import Swal from 'sweetalert2';
import * as Draggabilly from 'draggabilly';
import { Platform } from '@ionic/angular';
import { SafariViewController } from '@awesome-cordova-plugins/safari-view-controller/ngx';
import { SwiperContainer } from 'swiper/element';
@Component({
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
  standalone:false
})
export class Tab1Page implements OnInit {

  @ViewChild('swiper') formSwiper!: ElementRef<SwiperContainer>;
  @ViewChild('swiper2') formSwiper2!: ElementRef<SwiperContainer>;
  @ViewChild('swiper3') formSwiper3!: ElementRef<SwiperContainer>;

  
  user = [] as any
  cars = [] as any
  car = {} as any
  newsarr = [];
  userId: string;
  elem;
  draggie;
  loaded = false;
  slideOpts = {
    initialSlide: 0,
    slidesPerView: 1.1,
    spaceBetween: 10,
    autoplay: true,
    centeredSlides: true,
  };
  slideOptshalf = {
    initialSlide: 0,
    slidesPerView: 1.1,
    spaceBetween: 10,
    autoplay: true,
    pagination: {
      el: '.swiper-pagination',
      type: 'none',
    },
  };
  slideOptsCar = {
    initialSlide: 0,
    slidesPerView: 1,
    spaceBetween: 20,
    autoplay: {
      delay: 5000
    },
    centeredSlides: true,
    pagination: {
      el: '.swiper-pagination',
      type: 'progressbar',
    },
    // loop: true,
  };

  constructor(
    public nav: NavController,
    private http: HttpClient,
    private storage: Storage,
    private platform: Platform,
    private safariViewController: SafariViewController,
    private translate: TranslateService,
    private actRoute: ActivatedRoute,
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
    Geolocation.checkPermissions().then(res => {
      if (res.coarseLocation != 'granted' || res.location != 'granted') {
        Geolocation.requestPermissions();
      }
    })

    firebase.auth().onAuthStateChanged(a => {
      if (a) {
        this.userId = a.uid;
        this.actRoute.queryParams.subscribe((a) => {
          this.dataer();
        })
      } else {
        this.nav.navigateRoot('login', { animationDirection: 'back' });
      }
    })
  }

  ngAfterViewInit() {
    const devWidth = this.platform.width();
    const devHeight = this.platform.height()
    this.elem = document.querySelector('.draggable');
    this.draggie = new Draggabilly(this.elem, {
      containment: true,
    });

    this.draggie.on('dragEnd', function (event) {
      let curY = event['clientY'];
      let curX = event['clientX'];
      const element = document.querySelector('.draggable');
      const { top, left, bottom, right } = element.getBoundingClientRect();
      const distances = {
        top: top,
        left: left,
        bottom: devHeight - bottom,
        right: devWidth - right
      };
      const closestEdge = Object.keys(distances).reduce((a, b) => distances[a] < distances[b] ? a : b);
      switch (closestEdge) {
        case 'top':
          this.setPosition(curX, 0);
          break;
        case 'left':
          this.setPosition(0, curY);
          break;
        case 'bottom':
          this.setPosition(curX, (devHeight - (71 + 55)));
          break;
        case 'right':
          this.setPosition((devWidth - 55), curY);
          break;
      }
    })

    let timer;
    let whatsapp = false;
    let safariCtrl = this.safariViewController
    this.draggie.on('pointerDown', function () {
      whatsapp = true;
      timer = setTimeout(() => {
        whatsapp = false;
        clearTimeout(timer)
      }, 200);
    })

    this.draggie.on('pointerUp', function () {
      if (whatsapp) {
        let holder = 'https://wa.me/+60182038322?text=Hello BateriHub, I would like to seek car battery breakdown support.'
        // + this.vendor.phone;
        safariCtrl.isAvailable()
          .then((available: boolean) => {
            if (available) {
              safariCtrl.show({
                url: holder,
                transition: 'curl',
                enterReaderModeIfAvailable: true,
              })
                .subscribe((result: any) => {
                  if (result.event === 'opened') console.log('Opened');
                  else if (result.event === 'loaded') console.log('Loaded');
                  else if (result.event === 'closed') console.log('Closed');
                },
                  (error: any) => window.open(holder)
                );
            } else {
              window.open(holder);
            }
          }
          ).catch(a => {
            window.open(holder);
          });
      }
      whatsapp = false;
      if (timer) {
        clearTimeout(timer)
      }
    })
  }

  gotoCarSupport() {
    let holder = "https://wa.me/+60147360014?text=Hi, " + this.user.name + " here from 'Car Support'. I would like to ask "
    let safariCtrl = this.safariViewController
    safariCtrl.isAvailable()
      .then((available: boolean) => {
        if (available) {
          safariCtrl.show({
            url: holder,
            transition: 'curl',
            enterReaderModeIfAvailable: true,
          })
            .subscribe((result: any) => {
              if (result.event === 'opened') console.log('Opened');
              else if (result.event === 'loaded') console.log('Loaded');
              else if (result.event === 'closed') console.log('Closed');
            },
              (error: any) => window.open(holder)
            );
        } else {
          window.open(holder);
        }
      }
      ).catch(a => {
        window.open(holder);
      });
  }
  channel;
  loadedChanel = false;
  loadedPromotion = false;
  once = false;
  limit = 0;
  dataer() {

    this.http.post('https://api.forcar.com.my:3000/getuser', { id: this.userId }).subscribe(a => {
      if (a['data']) {
        this.user = a['data'];
      } else {
        firebase.auth().signOut();
      }
    })

    this.http.post('https://api.forcar.com.my:3000/getusercar', { id: this.userId }).subscribe(async b => {
      this.cars = await b['data'].sort((x, y) => {
        if (x.date_insurance - y.date_insurance) {
          return -1
        }
      });
      
      this.car = b['data'][0];
      this.loaded = true;

      if (!this.cars.length && !this.once && this.userId) {
        Swal.fire({
          title: this.translate.instant('locale.Add your car'),
          text: this.translate.instant('locale.Add your car info for personalised features and convenience'),
          showCancelButton: true,
         
          confirmButtonText: this.translate.instant('button.Add Car'),
          reverseButtons: true,
          cancelButtonText: this.translate.instant('button.Cancel'),
          heightAuto: false,
          didOpen: () => {
            this.once = true;
          }
        }).then(aftClick => {
          if (aftClick.isConfirmed) {
            this.nav.navigateForward('mycar');
          }
        })
      }

    });

    if (!this.loadedChanel) {
      this.http.get('https://api.forcar.com.my:3000/selecttruenews').subscribe(f => {
        return new Promise(resolve => {
          this.newsarr = f['data'];
          resolve(this.loadedChanel = true);
        })
      })
    }

    if (!this.loadedPromotion) {
      this.http.get('https://api.forcar.com.my:3000/selecttruechannal').subscribe(s => {
        return new Promise(resolve => {
          this.channel = s['data'].slice(0, 3);
          resolve(this.loadedPromotion = true);
        })
      })
    }

    this.http.post('https://api.forcar.com.my:3000/readuserpreapproval', { uid: this.userId }).subscribe(a => {
      if (a['data']) {
        if (a['data']['status'] == 'Approved') {
          this.limit = a['data']['approvedlimit'];
        }
      }
    })

  }

  lengthof(x) {
    return x ? Object.keys(x || {}).length : 0
  }

  slideChanged(slides) {
    slides.startAutoplay()
  }

  ionViewDidEnter() {
    // this.slider.startAutoplay();
  }

  ionViewWillLeave() {
    // this.slider.stopAutoplay();
    this.formSwiper.nativeElement.swiper.slideTo(0)
    this.formSwiper2.nativeElement.swiper.slideTo(0)
    this.formSwiper3.nativeElement.swiper.slideTo(0)
  }

  gomycar() {
    this.nav.navigateForward('mycar?id=' + this.user.id)
  }

  goemergency() {
    this.nav.navigateForward('favorite')
  }

  gopromo() {
    this.nav.navigateForward('promotion')
  }

  gopromodetail(x) {

    let navExtra: NavigationExtras = {
      queryParams: {
        details: JSON.stringify(x)
      }
    }

    this.nav.navigateForward(['forchannelnewslist'], navExtra)
  }

  gochanneldetail(x) {
    this.nav.navigateForward('forchanneldetails?id=' + x.channel_id)
  }

  goforcare() {
    this.nav.navigateForward('forcare')
  }

  comingsoon() {
    const Toast = Swal.mixin({
      toast: true,
      position: 'top',
      showConfirmButton: false,
      timer: 1500,
      timerProgressBar: true,
    })

    Toast.fire({
      icon: 'info',
      title: this.translate.instant('locale.Coming Soon')
    })
  }

  gosupport() {
    this.nav.navigateForward('forsupport')
  }

  gobattery() {
    this.nav.navigateForward('forsupportbattery')
  }

  gomall() {
    this.nav.navigateForward('formall')
  }

  gochannel() {
    this.nav.navigateForward('forchannel')
  }

  edit() {
    this.nav.navigateForward('profile-edit?userid=' + this.user.id);
  }

  govoucher() {
    this.nav.navigateForward('vouchers');
  }

  goformall() {
    this.nav.navigateForward('formall');
  }

  tocardetails(x) {
    this.nav.navigateForward('mycardetails?id=' + x.car_id)
  }

  checkRoadTaxExpired(x) {
    let today = Date.now();
    if (x < today) {
      return 'expired'
    }
    if (x > today) {
      let fromNow = x - today;
      if (fromNow < 7889400000) {
        return 'expiring soon'
      } else {
        return;
      }
    }
  }

  checkNextService(x) {
    let today = Date.now();
    if (x < today) {
      return 'due'
    }
    if (x > today) {
      let fromNow = x - today;
      if (fromNow < 7889400000) {
        return x
      } else {
        return;
      }
    }
  }

  getModelOnly(x) {
    return x.split(' ')[0];
  }

}
