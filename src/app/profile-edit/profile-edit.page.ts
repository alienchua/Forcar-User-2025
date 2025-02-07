import { Component, OnInit } from '@angular/core';
import { IonRouterOutlet, NavController } from '@ionic/angular';
import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http';
import { TranslateService } from '@ngx-translate/core';
import firebase from 'firebase'
import Swal from 'sweetalert2';
import * as EXIF from 'exif-js';
import * as promiseAny from 'promise-any';
import { BentoService } from '../bento.service';


@Component({
  selector: 'app-profile-edit',
  templateUrl: './profile-edit.page.html',
  styleUrls: ['./profile-edit.page.scss'],
  standalone: false
})
export class ProfileEditPage implements OnInit {

  focus;
  user = {} as any;

  // user_ori = {}

  oriname = ''

  id = ''

  constructor(private nav: NavController, private http: HttpClient, private bento: BentoService, public router: IonRouterOutlet,
    private translate: TranslateService,
    private storage: Storage) { 
      // this.storage.create().then(() => {
        this.storage.get('lang').then(data => {
          
          if (data) {
            translate.use(data);
          }else{
            this.translate.setDefaultLang('en');
          }
        })
      // });
    }

  imagectype;
  imagec;
  base64img;


  fileChange(event, maxsize) {
    if (event.target.files && event.target.files[0] && event.target.files[0].size < 10485768) {
      this.imagectype = event.target.files[0].type;
      EXIF.getData(event.target.files[0], () => {
        const orientation = EXIF.getTag(this, 'Orientation');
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
          const width = can.width; const styleWidth = can.style.width;
          const height = can.height; const styleHeight = can.style.height;
          if (event.target.files[0] && event.target.files[0].exifdata.Orientation) {
            // console.log(event.target.files[0].exifdata.Orientation);
            if (event.target.files[0].exifdata.Orientation > 4) {
              can.width = height; can.style.width = styleHeight;
              can.height = width; can.style.height = styleWidth;
            }
            switch (event.target.files[0].exifdata.Orientation) {
              case 2: ctx.translate(width, 0); ctx.scale(-1, 1); break;
              case 3: ctx.translate(width, height); ctx.rotate(Math.PI); break;
              case 4: ctx.translate(0, height); ctx.scale(1, -1); break;
              case 5: ctx.rotate(0.5 * Math.PI); ctx.scale(1, -1); break;
              case 6: ctx.rotate(0.5 * Math.PI); ctx.translate(0, -height); break;
              case 7: ctx.rotate(0.5 * Math.PI); ctx.translate(width, -height); ctx.scale(-1, 1); break;
              case 8: ctx.rotate(-0.5 * Math.PI); ctx.translate(-width, 0); break;
            }
          }

          ctx.drawImage(thisImage, 0, 0, iwScaled, ihScaled);
          ctx.restore();

          this.imagec = can.toDataURL();

          const imgggg = this.imagec.replace(';base64,', 'thisisathingtoreplace;');
          const imgarr = imgggg.split('thisisathingtoreplace;');
          this.base64img = imgarr[1];
          event.target.value = '';
          this.user.photo = "https://c.tenor.com/28DFFVtvNqYAAAAC/loading.gif";
          const promises = [this.bento.uploadToImgur(this.base64img), this.bento.uploadToImgbb(this.base64img)];

          promiseAny(promises).then((value) => {
            this.user.photo = value;
          });

          // this.uploadToImgur(this.base64img, this.photo.length - 1);
          //console.log(this.imagec)

        };
        thisImage.src = URL.createObjectURL(event.target.files[0]);
        // eval('this.'+el+'.nativeElement.value = null;')
      })
    } else {
      Swal.close();
      alert(this.translate.instant('locale.This file is too large') + ', ' + event.target.files[0].size / (10241024) + 'MB! (' + this.translate.instant('locale.Please upload a file less than 8MB') + ')');
    }
  }

  lengthof(x) {
    return x ? Object.keys(x).length : 0;
  }

  ngOnInit() {
    firebase.auth().onAuthStateChanged(user => {

      if (user) {

        this.id = user.uid
        this.http.post('https://api.forcar.com.my:3000/getuser', {
          id: user.uid
        }).subscribe(f => {

          this.user = f['data']
          delete this.user['saved']
          this.oriname = this.user['name']
        })

      }
    })

  }

  back() {
    this.router.canGoBack() ? this.nav.pop() : this.nav.navigateBack('tabs/tab3')
  }

  complete() {

    Swal.fire({
      title: this.translate.instant('locale.Update User Information'),
      text: this.translate.instant('locale.Are you sure want to update your Information?'),
      icon: 'warning',
      showCancelButton: true,
      heightAuto: false,
      confirmButtonText: this.translate.instant('button.Confirm'),
      reverseButtons: true,
      cancelButtonText: this.translate.instant('button.Cancel'),
      cancelButtonColor: '#ff0000',
     
    }).then(a => {

      if (a.isConfirmed) {

        this.http.post('https://api.forcar.com.my:3000/updateuser',
          {
            id: this.user['id'],
            email2: this.user['email2'],
            name: this.user['name'],
            photo: this.user.photo
          }
        ).subscribe(f => {

          console.log(f)
          Swal.fire({
            text: this.translate.instant('locale.Change Successfully!'),
            icon: 'success',
            timer: 3000,
            heightAuto: false,
            confirmButtonText: this.translate.instant('button.Confirm'),
            reverseButtons: true,
           
          });

          this.bento.publishTriggerer({ ok: true });
        })
      }
    })

  }

}
