import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { AlertController, NavController, ModalController, ToastController } from '@ionic/angular';
import { SafariViewController } from '@awesome-cordova-plugins/safari-view-controller/ngx';
import { Geolocation } from '@capacitor/geolocation';
import { Storage } from '@ionic/storage';
import Swal from 'sweetalert2';
import { TranslateService } from '@ngx-translate/core';

import firebase from 'firebase';
@Component({
  selector: 'app-formalldetails',
  templateUrl: './formalldetails.page.html',
  styleUrls: ['./formalldetails.page.scss'],
  standalone: false
})
export class FormalldetailsPage implements OnInit {

  constructor(public nav: NavController, private safariViewController: SafariViewController, private toastController: ToastController, public translate: TranslateService,
    private http: HttpClient, private actRoute: ActivatedRoute, private storage: Storage, private alertController: AlertController) { }

  product = [] as any;
  cartlist = [] as any;
  date = new Date().getTime();
  id;
  slideOpts = {
    initialSlide: 1,
    speed: 400
  };
  isAlertOpen = false;
  alertButtons = ['Action'];
  alertInputs = [
    {
      placeholder: 'Name',
    },
    {
      placeholder: 'Nickname (max 8 characters)',
      attributes: {
        maxlength: 8,
      },
    },
    {
      type: 'number',
      placeholder: 'Age',
      min: 1,
      max: 100,
    },
    {
      type: 'textarea',
      placeholder: 'A little about yourself',
    },
  ];
  lang = 'en'
  language = {
    ['Description']: {
      zh: "详情",
      en: "Desciption",
    },
    ['Terms and Conditions']: {
      zh: "条款和条件",
      en: "Terms and Conditions",
    },
    ['Contact Seller']: {
      zh: "联络商家",
      en: "Contact Seller",
    }
  }
  milestone = 0;

  condis(x) {
    if (((x || '').toString()).substring(0, 1) == '6') {
      return x
    } else if (((x || '').toString()).substring(0, 1) == '0') {
      return '6' + x
    } else {
      return '60' + x
    }
  }

  async purchaseBy(methods) {
    const alert = await this.alertController.create({
      header: methods == 'cart' ? 'Add to cart' : 'Proceed checkout',
      buttons: [{ text: 'Cancel', role: 'cancel' }, { text: 'OK', role: 'complete' }],
      inputs: [
        {
          type: 'number',
          placeholder: 'Quantity',
          min: 1,
          max: 100,
        },
      ],
    });

    await alert.present();

    const { role, data } = await alert.onDidDismiss();

    if (role == 'complete') {
      if (Object.values(data.values)[0]) {
        let footer = document.getElementById('thefooter');
        if (footer != null) {
          let div = document.createElement('div');
          div.style.position = "absolute";
          div.style.bottom = "50px";
          div.style.left = methods == 'checkout' ? 'calc(55vw + 35px)' : "calc(5vw + 35px)";
          div.style.background = "white";
          div.style.opacity = "0.7";
          div.style.transition = "bottom 1s, left 1s .2s, scale .5s .5s, opacity .5s .6s";

          let img = document.createElement('img');
          img.src = this.product.picture[0];
          img.style.width = "70px";
          img.style.height = "55px";
          img.style.objectFit = "contain";
          img.style.boxShadow = "0px 0px 10px #0000005c";

          div.appendChild(img);
          footer.appendChild(div);

          setTimeout(() => {
            div.style.bottom = "90vh";
            div.style.left = "80vw";
            div.style.scale = "0";
            div.style.opacity = "0";
          }, 200);

          setTimeout(() => {
            div.remove();
          }, 1000);
        }
      } else {
        Swal.fire({
          text: 'Please add at least 1 items to continue!',
          icon: 'error',
          showCancelButton: false,
          showConfirmButton: false,
          timer: 1200,
          heightAuto: false
        })
      }
    }

  }

  qty = 1;

  addToCart(x) {
    let index = this.carts.findIndex(a => a.no == this.product.no)
    if (index < 0) {
      this.carts.push({ ...this.product, selectedQty: this.qty });
    } else {
      this.carts[index].selectedQty += this.qty;
    }
    localStorage.setItem('cart', JSON.stringify(this.carts));
    this.purchaseAnimation(x)
    Swal.fire({ title: '成功', text: '商品已加入购物车！', icon: 'success', confirmButtonText: 'Ok', confirmButtonColor: '#00a33c', timer: 1500, heightAuto: false })
    setTimeout(() => {
      document.getElementById('box').style.zIndex = '-1000';
    }, 300);
  }

  async purchaseAnimation(methods) {

    let footer = document.getElementById('thefooter');
    if (footer != null) {
      let div = document.createElement('div');
      div.style.position = "absolute";
      div.style.bottom = "50px";
      div.style.left = methods == 'checkout' ? 'calc(55vw + 35px)' : "calc(5vw + 35px)";
      div.style.background = "white";
      div.style.opacity = "0.7";
      div.style.transition = "bottom 1s, left 1s .2s, scale .5s .5s, opacity .5s .6s";

      let img = document.createElement('img');
      img.src = this.product.picture[0];
      img.style.width = "70px";
      img.style.height = "55px";
      img.style.objectFit = "contain";
      img.style.boxShadow = "0px 0px 10px #0000005c";

      div.appendChild(img);
      footer.appendChild(div);

      setTimeout(() => {
        div.style.bottom = "90vh";
        div.style.left = "80vw";
        div.style.scale = "0";
        div.style.opacity = "0";
      }, 200);

      setTimeout(() => {
        div.remove();
      }, 1000);
    }
  }

  convertTimestampToDuration(timestamp: number): string {
    // Convert milliseconds timestamp to seconds
    const timestampSeconds: number = timestamp / 1000;

    // Convert timestamp to Date object
    const dateObject: Date = new Date(timestampSeconds * 1000);

    // Calculate duration components
    const days: number = Math.floor(dateObject.getUTCDate() - 1);
    const hours: number = dateObject.getUTCHours();
    const minutes: number = dateObject.getUTCMinutes();
    const seconds: number = dateObject.getUTCSeconds();

    // Build the result string
    let result: string[] = [];
    if (days > 0) result.push(`${days} day${days > 1 ? 's' : ''}`);
    result.push(`${hours} hour${hours > 1 ? 's' : ''}`);
    result.push(`${minutes} min${minutes > 1 ? 's' : ''}`);
    // if (seconds > 0) result.push(`${seconds} sec${seconds > 1 ? 's' : ''}`);

    // Combine components with spaces
    const resultString: string = result.join(' ');

    return resultString;
  }

  convertTimestampToDuration2(timestamp: number): string {
    // Convert milliseconds timestamp to seconds
    const timestampSeconds: number = timestamp / 1000;

    // Convert timestamp to Date object
    const dateObject: Date = new Date(timestampSeconds * 1000);

    // Calculate duration components
    const days: number = Math.floor(dateObject.getUTCDate() - 1);
    const hours: number = dateObject.getUTCHours();
    const minutes: number = dateObject.getUTCMinutes();
    const seconds: number = dateObject.getUTCSeconds();

    // Build the result string
    let result: string[] = [];
    if (days > 0) result.push(`${days} Days ${hours}:${minutes}:${seconds}`);
    // Combine components with spaces
    const resultString: string = result.join(' ');

    return resultString;
  }



  navto(x) {
    if (x == 'mproduct-edit') {
      this.nav.navigateForward(x + "?items=" + encodeURIComponent(JSON.stringify([this.product["no"]])) + '&qty=' + this.qty + '&type=checkout');
    } else {
      this.nav.navigateForward(x);
    }
  }

  grouper(x) {
    let temp = (x || []).map(a => a['name'])
    return temp.join(', ');
  }

  vendors: any = [];
  user = {} as any;
  carts = (JSON.parse(localStorage.getItem('cart')) || []);
  wishlist = [] as any

  counter;
  widthCalc = 0;
  ngOnDestroy(): void {
    clearInterval(this.counter);
  }
  contact = 0 as any    
  exclusive: any = [];
  wishlisted: boolean = false;
  async ngOnInit() {

    firebase.database().ref('settings/cumallcontact').once('value', async (res) => {
      console.log(res.val())
      this.contact = res.val() || '0147360014'
    })

    this.counter = setInterval(() => {
      this.date += 1000
    }, 1000);

    firebase.auth().onAuthStateChanged(a => {
      if (a.uid) {
        this.user = a.uid
        firebase.database().ref('exclusive_merchant').once('value', async (res) => {
          this.exclusive = await res.val();
          Object.values(this.exclusive).forEach(element => {
            this.http.post('https://api.forcar.com.my:3000/getvendor2', {
              id: element,
              userid: this.user
            }).subscribe(async vendor => {
              this.vendors.push(await vendor['data'])
            })
          });
        })
      }

    })

    try {
      const geo = await Geolocation.checkPermissions();
      if (geo.location == 'denied' || geo.coarseLocation == 'denied') {
        this.distancer = { latitude: 0, longitude: 0 }
        Geolocation.requestPermissions();
      } else if (geo.location == 'granted' || geo.coarseLocation == 'granted') {
        Geolocation.getCurrentPosition().then(located => {
          this.distancer = located.coords;
        })
      } else {
        this.distancer = { latitude: 0, longitude: 0 }
        Geolocation.requestPermissions();
      }
    } catch (error) {
      this.distancer = { latitude: 0, longitude: 0 }
      Geolocation.requestPermissions();
    }

    this.storage.create();

    this.storage.get('lang').then(data => {
      if (data == 'zh' || data == 'en') {
        this.lang = data;
      }
    })

    this.actRoute.queryParams.subscribe(a => {

      this.id = a['id'];
      this.http.post('https://api.forcar.com.my:3000/productDetails', { no: this.id }).subscribe(async (f) => {
        this.product = await f['data'];
        this.checkIfAlreadyWishlist(this.product.no);
        this.widthCalc = this.product?.special_price?.length || 0;
        if (this.product.type == 'Group') {
          let index = this.product.special_price.findIndex(a => a['qty'] > (this.product.totalsales || 0))
          this.milestone = index == -1 ? this.product.special_price.length - 1 : index - 1
        }
      })

    })

  }

  imageParser(x) {
    if (JSON.parse(x).length) {
      return JSON.parse(x)[0]['name'] || 'assets/emptygarage.jpg';
    } else {
      return 'assets/emptygarage.jpg';
    }

  }

  back() {
    this.nav.pop();
  }

  lengthof(x) {
    return Object.values(x || {}).length
  }

  whatsapp() {
    let holder = 'https://wa.me/'+this.contact+'?text=I want to enquire more about ' + this.product.name;
    this.safariViewController.isAvailable()
      .then((available: boolean) => {
        if (available) {
          this.safariViewController.show({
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

  async presentToast(x) {
    const toast = await this.toastController.create({
      message: x,
      duration: 1200,
      position: 'bottom',
      color: 'primary'
    });

    await toast.present();
  }

  requestQuotation() {
    this.whatsapp();
  }

  distancer = { latitude: 0, longitude: 0 } as any;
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

  toCheck: any;
  checkIfAlreadyWishlist(x) {
    this.storage.get('forcar_wishlist').then(async res => {
      this.toCheck = JSON.parse(await res)
      if (this.toCheck.some((a) => a.no == x)) this.wishlisted = true;
    })
  }


  updatewishlist() {
    this.http.post('https://api.forcar.com.my:3000/updateUserWishList', { product_id: this.id, id: this.user }).subscribe(async (f) => {
      if (this.wishlisted) {
        this.wishlisted = false;

        const index = this.toCheck.findIndex(a => a.no == this.id);
        if (index != -1) this.toCheck.splice(index, 1);

        this.presentToast(this.translate.instant('locale.Removed from wishlist'))
      } else {
        this.wishlisted = true;

        this.toCheck.push(this.product);

        this.presentToast(this.translate.instant('locale.Added to wishlist'))
      }
      this.storage.set('forcar_wishlist', JSON.stringify(this.toCheck))
    })

  }

}
