import { HttpClient } from '@angular/common/http';
import { Component, OnInit, ViewChild, AfterViewInit } from '@angular/core';
import { NavController, Platform } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { InfiniteScrollCustomEvent } from '@ionic/angular';
import { IonSearchbar } from '@ionic/angular';

@Component({
  selector: 'app-formalllist',
  templateUrl: './formalllist.page.html',
  styleUrls: ['./formalllist.page.scss'],
  standalone: false
})
export class FormalllistPage implements OnInit {
  @ViewChild('searchbar', { static: false }) searchbar: IonSearchbar;
  constructor(public nav: NavController, private http: HttpClient, private storage: Storage, public platform: Platform,) { }

  vendor_id
  products = [] as any;
  categories = [] as any;
  selected = 'all' as any;
  selectedsub = 'all';
  keyword = '';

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
    ['Category']: {
      zh: "类别",
      en: "Category",
    },
    ["All"]: {
      zh: "全部",
      en: "All",
    },
    ["units"]: {
      zh: "个",
      en: "units",
    },
    ["within 2 minutes"]: {
      zh: "2 分钟以内",
      en: "within 2 minutes",
    },
    ["Confirm Your Number"]: {
      zh: "确认手机号码",
      en: "Confirm Your Number",
    },
    ["Mobile No."]: {
      zh: "手机号码",
      en: "Mobile No.",
    },
    ["Didn't get the SMS?"]: {
      zh: "没收到短信？",
      en: "Didn't get the SMS?",
    },
    ["Resend Code"]: {
      zh: "重新发送代码",
      en: "Resend Code",
    },
    ["Confirm"]: {
      zh: "确认",
      en: "Confirm",
    },
    ["Password"]: {
      zh: "密码",
      en: "Password",
    },
  }

  items = [];
  date = new Date().getTime();
  category = [] as any;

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

  lengthof(x) {
    return x ? Object.keys(x).length : 0
  }

  navto(x) {
    this.nav.navigateForward(x);
  }

  ngAfterViewInit() {
    // Use setTimeout to ensure that the view is fully initialized
    this.searchbar.setFocus();
  }

  ngOnInit() {
    // this.http.post('https://api.forcar.com.my:3000/user/getProducts', {}).subscribe(f => {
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

    this.http.get('https://api.forcar.com.my:3000/getAllUserProducts').subscribe(f => {
      this.products = f['data']
      console.log(this.products)

      for (let i = 0; i < this.products.length; i++) {

        if (this.products[i].type == 'Group') {
          let index = this.products[i].special_price.findIndex(a => a['qty'] > (this.products[i].totalsales || 0))
          this.products[i]['price'] = this.products[i].special_price[index == -1 ? this.products[i].special_price.length - 1 : index - 1]['price']
          console.log(this.products[i])
        }

      }

    })

    this.http.get('https://api.forcar.com.my:3000/userCategory').subscribe(f => {
      this.category = f['data']
      console.log(this.category)
    })
    // this.generateItems();
  }

  private generateItems() {
    const count = this.items.length + 1;
    for (let i = 0; i < 50; i++) {
      this.items.push(`Item ${count + i}`);
    }

  }

  onIonInfinite(ev) {
    this.generateItems();
    setTimeout(() => {
      (ev as InfiniteScrollCustomEvent).target.complete();
    }, 500);
  }

  tabs = 'items'

  selectMode(x) {
    this.tabs = x;
  }
  
 

  filterer(x) {
    // console.log(this.selected);
    // console.log(this.selectedsub);
    
    // && (this.tabs == 'bulk' ? a['type'] == 'Group' : a['type'] != 'Group')
    return x ? x.filter(a => (((a.name || '')).toLowerCase()).includes(this.keyword.toLowerCase())
  
      && (this.selected == 'all' ? true : a['main_category'] == this.selected['name'])
      && (this.selectedsub == 'all' ? true : a['sub_category'] == this.selectedsub)

    ) : []
  }

  rounder(x) {
    return Math.floor(x);
  }

  widtherget() {
    return this.platform.width();
  }

}
