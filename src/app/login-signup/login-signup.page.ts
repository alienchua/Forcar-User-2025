import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { IonRouterOutlet, NavController } from '@ionic/angular';
import Swal from 'sweetalert2';
@Component({
  selector: 'app-login-signup',
  templateUrl: './login-signup.page.html',
  styleUrls: ['./login-signup.page.scss'],
  standalone: false
})
export class LoginSignupPage implements OnInit {

  constructor(public router: IonRouterOutlet,
    private nav: NavController, private http: HttpClient, private actRoute: ActivatedRoute, private storage: Storage, private translate: TranslateService,) {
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

  step = 0;
  timer = 30;
  terms = false;
  key = [] as any;
  user = [] as any;
  timers;
  otp = false;
  show = false;

  OTPer(x, y) {
    let format = /\d+/;
    let temp = <HTMLDataElement>document.getElementById(y);
    console.log(temp.value.match(format));
    if (temp.value.match(format) ? temp.value.match(format).input != '' : false) {
      if (x != 'finish') {
        console.log(x);
        document.getElementById(x).focus();
      } else {
        console.log('verified');
      }
    } else {
      temp.value = null;
    }
  }

  condis(x) {
    if (((x || '').toString()).substring(0, 1) == '+') {
      return x.substring(1, x.length)
    } else if (((x || '').toString()).substring(0, 1) == '6') {
      return x
    } else if (((x || '').toString()).substring(0, 1) == '0') {
      return '6' + x
    } else {
      return '60' + x
    }
  }

  ngOnInit() {
  }

  back() {
    clearInterval(this.timers);
    this.step == 1 ? this.step = 0 : this.nav.pop();
  }

  code = '';
  callsms(x) {
    this.code = Math.floor(100000 + Math.random() * 900000).toString();
    this.http.post('https://api.forcar.com.my:3000/smsprovide', {
      phone: x,
      code: this.code,
    }).subscribe(a => {
      console.log(a);
    })
  }

  resend() {
    this.callsms(this.condis(this.user.contact));
    this.timer = 30;
    this.timers = setInterval(() => {
      if (this.timer <= 0) {
        clearInterval(this.timers);
      } else {
        this.timer -= 1;
      }
    }, 1000);
  }

  termers() {
    this.nav.navigateForward('terms');
  }

  lengthof(x) {
    return x ? Object.values(x).length : 0
  }

  oriuser = {} as any;

  nexter() {


    if (this.user.password && this.user.contact && this.terms) {

      this.http.post('https://api.forcar.com.my:3000/checkphone', { phone: this.condis(this.user.contact) }).subscribe((s) => {
        this.oriuser = s['data'][0];
        this.otp = s['data'][0] ? s['data'][0].otp : false;

        if (this.lengthof(s['data']) > 0 && s['data'][0].otp) {
          Swal.fire({
            icon: 'error',
            title: this.translate.instant('locale.Error'),
            text: this.translate.instant('locale.This contact number is used by other people!'),
            timer: 2000,
            heightAuto: false,
            confirmButtonText: this.translate.instant('button.Confirm'),
            reverseButtons: true,
           
          })
        } else {
          this.step = 1;
          this.timer = 30;
          this.callsms(this.condis(this.user.contact));
          this.timers = setInterval(() => {
            if (this.timer <= 0) {
              clearInterval(this.timers);
            } else {
              this.timer -= 1;
            }
          }, 1000);
        }
      });


    } else {
      Swal.fire({
        icon: 'error',
        title: this.translate.instant('locale.Error'),
        text: this.translate.instant('locale.Please fill in all required fields'),
        timer: 2000,
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
       
      })
    }
    // call sms 
  }

  verified() {
    if (this.code == this.key.reduce((a, b) => a += b, '')) {

      if (this.lengthof(this.oriuser)) {
        this.http.post('https://api.forcar.com.my:3000/updateuser', { id: this.oriuser['id'], otp: true, create_by: 'users', password: this.user.password }).subscribe(e => {
          this.http.post('https://api.forcar.com.my:3000/changepassword', { uid: this.oriuser['id'], password: this.user.password, type: 'user' }).subscribe(f => {
            Swal.fire({
              icon: "success",
              title: this.translate.instant('locale.Success'),
              text: this.translate.instant('locale.Create Successfully!'),
              timer: 2000,
              heightAuto: false,
              confirmButtonText: this.translate.instant('button.Confirm'),
              reverseButtons: true,
             
            });
            this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1');
          });
        })
      } else {
        this.http.post('https://api.forcar.com.my:3000/insertuser', {
          date: new Date().getTime(),
          email: (this.condis(this.user.contact) + '@gmail.com'),
          name: 'New User - ' + this.condis(this.user.contact),
          password: this.user.password,
          phone: this.condis(this.user.contact),
          status: true,
          otp: true,
          create_by: 'users',
          photo: 'https://i.pinimg.com/originals/d1/1a/45/d11a452f5ce6ab534e083cdc11e8035e.png'
        }).subscribe(f => {
          Swal.fire({
            icon: "success",
            title: this.translate.instant('locale.Success'),
            text: this.translate.instant('locale.Create Successfully!'),
            heightAuto: false,
            confirmButtonText: this.translate.instant('button.Confirm'),
            reverseButtons: true,
            timer: 2000,
           
          });
          this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab1');
        })
      }
    } else {
      Swal.fire({
        icon: "error",
        title: this.translate.instant('locale.Fail'),
        text: this.translate.instant("locale.Incorrect. Please try again."),
        timer: 2000,
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
       
      })
    }
  }
}
