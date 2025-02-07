import { Component, OnInit } from '@angular/core';
import { IonRouterOutlet, NavController, Platform } from '@ionic/angular';
import { BentoService } from '../bento.service';
import * as promiseAny from 'promise-any';
import Swal from 'sweetalert2';
import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import { ActivatedRoute } from '@angular/router';

@Component({
  selector: 'app-support-create',
  templateUrl: './support-create.page.html',
  styleUrls: ['./support-create.page.scss'],
  standalone: false
})
export class SupportCreatePage implements OnInit {

  ticket = [] as any;
  user = [] as any;
  photo = [] as any;
  constructor(public router: IonRouterOutlet, public actRoute: ActivatedRoute, public bento: BentoService, private nav: NavController, private platform: Platform, private httper: HttpClient, private storage: Storage,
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
  userid = "";
  ngOnInit() {

    this.actRoute.queryParams.subscribe(a => {
      this.userid = a['userid']

      this.httper.post('https://api.forcar.com.my:3000/getuser', {
        id: this.userid
      }).subscribe(f => {
        this.user = f['data']
        this.user.contact = this.user.phone;
        console.log(this.user)
      })

    })


  }

  back() {
    // public router:IonRouterOutlet
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('support-ticket?userid=' + this.userid)
  }

  widtherget() {
    return this.platform.width();
  }

  lengthof(x) {
    return x ? Object.keys(x || {}).length : 0
  }

  imagec
  imagectype
  base64img

  fileChange(event, maxsize) {
    if (event.target.files && event.target.files[0] && event.target.files[0].size < (10485768)) {
      this.imagectype = event.target.files[0].type;
      const can = document.createElement('canvas');
      const ctx = can.getContext('2d');
      const thisImage = new Image;

      const maxW = maxsize;
      const maxH = maxsize;
      thisImage.onload = (a) => {

        // console.log(a);
        const iw = thisImage.width;
        const ih = thisImage.height;
        const scale = Math.min((maxW / iw), (maxH / ih));
        const iwScaled = iw * scale;
        const ihScaled = ih * scale;
        can.width = iwScaled;
        can.height = ihScaled;
        ctx.save();
        console.log(event.target.files[0]);

        ctx.drawImage(thisImage, 0, 0, iwScaled, ihScaled);
        ctx.restore();
        this.imagec = can.toDataURL();
        const imgggg = this.imagec.replace(';base64,', 'thisisathingtoreplace;');
        const imgarr = imgggg.split('thisisathingtoreplace;');
        this.base64img = imgarr[1];
        event.target.value = '';
        this.photo.push(
          // this.imagec
          "https://media3.giphy.com/media/xTk9ZvMnbIiIew7IpW/giphy.gif",
        );
        let currenter = this.lengthof(JSON.parse(JSON.stringify(this.photo))) - 1

        const promises = [this.bento.uploadToImgbb(this.base64img)];

        promiseAny(promises).then((value) => {
          console.log(value);
          this.photo[currenter] = value;
        });
      };
      thisImage.src = URL.createObjectURL(event.target.files[0]);
      // eval('this.'+el+'.nativeElement.value = null;')
    } else {
      alert(this.translate.instant('locale.This file is too large') + ', ' + event.target.files[0].size / (10241024) + 'MB! (' + this.translate.instant('locale.Please upload a file less than 8MB') + ')');
    }
  }

  deleteimage(code, i) {
    eval(code + '.splice(' + i + ',1);');
  }

  rounder(x) {
    return Math.floor(x);
  }

  create() {
    Swal.fire({
      title: this.translate.instant('locale.Create in Progress'),
      text: this.translate.instant('locale.Please wait...'),
      showConfirmButton: false,
      heightAuto: false,
      confirmButtonText: this.translate.instant('button.Confirm'),
      reverseButtons: true,
     
    });


    let body = {
      title: this.ticket.title,
      description: this.ticket.description,
      date: new Date().getTime(),
      userid: this.userid,
      photo: JSON.stringify(this.photo || []),
      respond_photo: JSON.stringify([]),
      name: this.user.name,
      contact: this.user.contact,
      email: this.user.email,
      status: false,
    }

    this.httper.post('https://api.forcar.com.my:3000/insertsupports', body).subscribe((s) => {
      Swal.close();
      Swal.fire({
        title: this.translate.instant('locale.Ticket Submitted'),
        text: this.translate.instant('locale.We will get back to you within 48 hours'),
        showConfirmButton: false,
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
        timer: 2000,
       
      })

      // this.bento.trigger(this.user.id);
      this.back();
    }, e => {
      Swal.fire({
        title: this.translate.instant('locale.Something went wrong'),
        text: this.translate.instant('locale.Please contact our support team. We apologize for any inconvenience caused'),
        showConfirmButton: false,
        heightAuto: false,
        confirmButtonText: this.translate.instant('button.Confirm'),
        reverseButtons: true,
        timer: 2000,
       
      })
      console.log(e);
    })



  }

}
