import { Storage } from '@ionic/storage';
import { HttpClient } from '@angular/common/http'; import { Component, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-uploadpdf',
  templateUrl: './uploadpdf.page.html',
  styleUrls: ['./uploadpdf.page.scss'],
  standalone: false
})
export class UploadpdfPage implements OnInit {

  constructor(private http: HttpClient,
    private translate: TranslateService,

    private storage: Storage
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

  }

  // pdf to blob
  // pdfToBlob(pdf) {
  //   const binaryData = [];
  //   binaryData.push(pdf);
  //   return new Blob(binaryData, { type: 'application/pdf' });
  // }

  // toBase64(blob) {
  //   const reader = new FileReader();
  //   return new Promise((res, rej) => {
  //     reader.readAsDataURL(blob);
  //     reader.onload = function () {
  //       res(reader.result);
  //     };
  //   });
  // }

  toBase64(blob) {
    const reader = new FileReader();
    return new Promise((res, rej) => {
      reader.readAsDataURL(blob);
      reader.onload = function () {
        res(reader.result);
      };
    });
  }

  fileChange(event) {
    if (event.target.files && event.target.files[0]) {
      this.toBase64(event.target.files[0]).then(data => {
        this.http.post('https://api.forcar.com.my:3000/uploadPDF', { base64: data }).subscribe((link) => {
          console.log(link['imageURL']);
        }, awe => {
          console.log(awe);
        })
      });

    } else {
      alert(this.translate.instant('locale.This file is too large') + ', ' + event.target.files[0].size / (10241024) + 'MB! (' + this.translate.instant('locale.Please upload a file less than 8MB') + ')');
    }
  }

}
