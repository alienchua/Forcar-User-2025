import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NavController, Platform } from '@ionic/angular';
import firebase from 'firebase';
import { Storage } from '@ionic/storage';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-formall',
  templateUrl: './formall.page.html',
  styleUrls: ['./formall.page.scss'],
  standalone: false
})
export class FormallPage implements OnInit {

  constructor(public nav: NavController, private http: HttpClient, private storage: Storage, public platform: Platform, public translate: TranslateService) { }

  slideOpts = {
    initialSlide: 1,
    speed: 400,
    spaceBetween: 0,
    pagination: {
      el: '.swiper-pagination',
      type: 'bullets',
    },
    autoplay: {
      delay: 5000
    },
  };

  vendor_id

  products = [] as any;
  Fproducts = [] as any;

  categories = [] as any;
  news = [] as any;
  select = 2;
  keyword = '';

  carts = (JSON.parse(localStorage.getItem('cart')) || []);
  date = new Date().getTime();

  lang = 'en'
  language = {
    ['FORCAR Merchant Mall']: {
      zh: "FORCAR 商城",
      en: "FORCAR Merchant Mall",
    },
    ['Search']: {
      zh: "搜索",
      en: "Search",
    },
    ['Public Deals']: {
      zh: "公共交易",
      en: "Public Deals",
    },
    ["No Sales Record Found"]: {
      zh: "无销售记录",
      en: "No Sales Record Found",
    },
    ["My Garage"]: {
      zh: "我的车库",
      en: "My Garage",
    },
    ["Forcar Deals"]: {
      zh: "Forcar 交易",
      en: "Forcar Deals",
    },
    ["Cars"]: {
      zh: "车辆",
      en: "Cars",
    },
    ["Category"]: {
      zh: "种类",
      en: "Category",
    },
    ["All"]: {
      zh: "全部",
      en: "All",
    },
    ["Add Car"]: {
      zh: "添加车辆",
      en: "Add Car",
    },
    ["Request list"]: {
      zh: "申请列表",
      en: "Request list",
    },
    ["Appointments"]: {
      zh: "预约",
      en: "Appointments",
    },
    ["Payment Due"]: {
      zh: "到期付款",
      en: "Payment Due",
    },
    ["See all"]: {
      zh: "查看全部",
      en: "See all",
    },
    ["Requested on"]: {
      zh: "申请于",
      en: "Requested on",
    },
    ["Appointments Request"]: {
      zh: "预约申请",
      en: "Appointments Request",
    },
    ["invoice in total"]: {
      zh: "总发票",
      en: "invoice in total",
    },
  }

  counter;

  ngOnDestroy(): void {
    clearInterval(this.counter);
  }

  selected = 'all' as any;
  filterer(x) {
    // console.log(this.selected);
    // console.log(this.selectedsub);

    // && (this.tabs == 'bulk' ? a['type'] == 'Group' : a['type'] != 'Group')
    return x ? x.filter(a => (((a.name || '')).toLowerCase()).includes(this.keyword.toLowerCase())

      && (this.selected == 'all' ? true : a['main_category'] == this.selected['name'])

    ) : []
  }

  category;
  ngOnInit(): void {
    this.http.get('https://api.forcar.com.my:3000/userCategory').subscribe(f => {
      this.category = f['data']
    })

    this.counter = setInterval(() => {
      this.date += 1000
    }, 1000);

    this.storage.get('lang').then(data => {
      if (data == 'zh' || data == 'en') {
        this.lang = data;
      }
    })

    firebase.auth().onAuthStateChanged(a => {
      if (a) {
        this.vendor_id = a.uid
        console.log(this.vendor_id)
        this.dataer();
      } else {
        this.nav.navigateRoot('login')
      }
    })


  }

  search(x) {
    return x.filter(a => (((a['name'] || "") + (a['sku'] || "")).toLowerCase()).includes((this.keyword || '').toLowerCase()) &&
      (this.selected == 'All' ? true : (a['category'] || []).some(b => b.name == this.selected)));
  }

  dataer() {
    // this.http.get('https://api.forcar.com.my:3000/selecttruenews_mall').subscribe(f => {
    //   this.news = f['data']
    //   console.log(this.news);
    // }, e => { })

    this.http.get('https://api.forcar.com.my:3000/getUserNews').subscribe(f => {
      this.news = f['data']
    }, e => { })

    this.http.get('https://api.forcar.com.my:3000/getRecommendedProducts').subscribe(f => {
      this.products = f['data']
      for (let i = 0; i < this.products.length; i++) {

        if (this.products[i].type == 'Group') {
          let index = this.products[i].special_price.findIndex(a => a['qty'] > (this.products[i].totalsales || 0))
          this.products[i]['price'] = this.products[i].special_price[index == -1 ? this.products[i].special_price.length - 1 : index - 1]['price']
        }
      }
    })

    this.http.post('https://api.forcar.com.my:3000/selectUserWishList', { id: this.vendor_id }).subscribe(async f => {
      this.storage.set('forcar_wishlist', JSON.stringify(await f['data']))
    })

    this.http.get('https://api.forcar.com.my:3000/selectallcategory').subscribe(f => {
      this.categories = f['data']
    }, e => { })

    // this.http.post('https://api.forcar.com.my:3000/user/getProductsRecommend', {}).subscribe(f => {
    //   this.products = f['data']
    //   console.log(this.products)
    //   for (let i = 0; i < this.products.length; i++) {

    //     if (this.products[i].type == 'Group') {
    //       let index = this.products[i].special_price.findIndex(a => a['qty'] > (this.products[i].totalsales || 0))
    //       this.products[i]['price'] = this.products[i].special_price[index == -1 ? this.products[i].special_price.length - 1 : index - 1]['price']
    //       console.log(this.products[i])
    //     }

    //   }


    // })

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

  openNews(x) {
    x.type == 'Product' ? this.navto('marketplace-detail?id=' + x.productid) : this.navto('news-detail?id=' + x.no)
  }

  navto(x) {
    this.nav.navigateForward(x)
  }

  createproduct() {

    // this.nav.navigateForward('mproduct-create')

    this.nav.navigateForward('mproduct-my')

  }

  rounder(x) {
    return Math.floor(x);
  }

  widtherget() {
    return this.platform.width();
  }


}
