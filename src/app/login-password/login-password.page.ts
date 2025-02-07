import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import {  NavController } from '@ionic/angular';
import Swal from 'sweetalert2';

@Component({
  selector: 'app-login-password',
  templateUrl: './login-password.page.html',
  styleUrls: ['./login-password.page.scss'],
  standalone: false
})
export class LoginPasswordPage implements OnInit {

  constructor(private nav: NavController, private http: HttpClient, private actRoute: ActivatedRoute, private storage: Storage, private translate: TranslateService,) {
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
    console.log(x, this.code);
    this.http.post('https://api.forcar.com.my:3000/smsprovide', {
      phone: x,
      code: this.code,
    }).subscribe(a => {
      console.log(a);
    })
  }

  resend() {
    console.log('resend');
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

  timers;

  lengthof(x) {
    return x ? Object.values(x).length : 0
  }

  id;

  nexter() {
    // CHECKER PHONE VALID
    if (this.user.contact) {

      this.http.post('https://api.forcar.com.my:3000/checkphone', { phone: this.condis(this.user.contact) }).subscribe((s) => {
        console.log(s);
        if (this.lengthof(s['data']) > 0) {
          this.id = s['data'][0].id;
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
        } else {
          Swal.fire({
            icon: 'error',
            title: this.translate.instant('locale.Error'),
            text: this.translate.instant('locale.This contact number does not exist!'),
            timer: 2000,
            heightAuto: false,
            confirmButtonText: this.translate.instant('button.Confirm'),
            reverseButtons: true,
           
          })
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
      this.step = 2;
    } else {
      Swal.fire({
        icon: "error",
        title: this.translate.instant('locale.Error'),
        text: this.translate.instant("locale.Incorrect. Please try again."),
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
        timer: 2000,
       
      })
    }
  }

  complete() {
    if (this.user.password.length > 5) {

      Swal.fire({
        title: this.translate.instant('locale.Confirmation'),
        text: this.translate.instant('locale.Confirm reset password?'),
        icon: 'info',
        showConfirmButton: true,
        showCancelButton: true,
        cancelButtonText: this.translate.instant('button.Cancel'),
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
       

      }).then(a => {
        if (a.isConfirmed) {
          Swal.fire({
            title: this.translate.instant('locale.Processing'),
            text: this.translate.instant('locale.Please wait...'),
            heightAuto: false,
            confirmButtonText: this.translate.instant('button.Confirm'),
            reverseButtons: true,
           
          });

          this.http.post('https://api.forcar.com.my:3000/changepassword', {
            uid: this.id,
            password: this.user.password,
            type: 'user',
          }).subscribe(f => {
            Swal.fire({
              icon: "success",
              title: this.translate.instant('locale.Success'),
              text: this.translate.instant('locale.Change Successfully!'),
              heightAuto: false,
              confirmButtonText: this.translate.instant('button.Confirm'),
              reverseButtons: true,
              timer: 2000,
             
            });
            this.back();
          })
        }
      });
    } else {
      Swal.fire({
        icon: "error",
        title: this.translate.instant('locale.Fail'),
        text: this.translate.instant('locale.Password must be 6 character above'),
        timer: 2000,
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
       
      })
    }
  }

}

