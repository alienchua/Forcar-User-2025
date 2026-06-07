import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import * as html2pdf from 'html2pdf.js';
import { PDFDocument } from 'pdf-lib';
import { TranslateService } from '@ngx-translate/core';
import { Storage } from '@ionic/storage';
import { CurrencyPipe, DatePipe } from '@angular/common';

@Component({
  selector: 'app-downloader',
  templateUrl: './downloader.page.html',
  styleUrls: ['./downloader.page.scss'],
  standalone: false
})
export class DownloaderPage implements OnInit {

  constructor(
    private actRoute: ActivatedRoute,
    private http: HttpClient,
    private translate: TranslateService,
    private storage: Storage,
    private datepipe: DatePipe,
    public currency: CurrencyPipe
  ) {
    this.storage.get('lang').then(data => {
      if (data) {
        translate.use(data);
      } else {
        this.translate.setDefaultLang('en');
      }
    })
  }
  type;
  order = [] as any;
  subtotal;
  vendor = [] as any;
  photo = '' as any

  rounding(temp) {
    const isMultipleOf05 = temp % 0.05 === 0;

    if (isMultipleOf05 || temp % 1 === 0.75) {
      return temp
    } else {
      const roundedValue = Math.round(temp / 0.05) * 0.05;
      return Math.max(roundedValue, 0.00)
    }
  }

  ngOnInit() {

    this.actRoute.queryParams.subscribe(a => {
      this.type = a['type'];
      if (a['type'] == 'quo') {
        this.http.post('https://api.forcar.com.my:3000/selectquotations', {
          quotation_id: a['id']
        }).subscribe(f => {
          this.order = f['data'];
          console.log(this.order)
          this.subtotal = (this.order.products || []).reduce((a, b) => (a + ((b['qty'] || 1) * b['price'])), 0)
          this.http.post('https://api.forcar.com.my:3000/getvendor', { id: this.order.vendorid }).subscribe(f => {
            this.vendor = f['data'];
            this.getBase64ImageFromUrl(this.vendor['logo']).then(a => {
              this.photo = a
            })
          })
        })
      } else if (a['type'] == 'receipt') {
        this.http.post('https://api.forcar.com.my:3000/getreceipt', {
          id: a['id'],
        }).subscribe(f => {
          this.order = f['data'][0];
        })
      } else {
        this.http.post('https://api.forcar.com.my:3000/selectorders', {
          quotation_id: a['id'],
        }).subscribe(f => {
          this.order = f['data'];
          console.log(this.order)
          this.subtotal = (this.order.products || []).reduce((a, b) => (a + ((b['qty'] || 1) * b['price'])), 0)
          this.http.post('https://api.forcar.com.my:3000/getvendor', { id: this.order.vendorid }).subscribe(f => {
            this.vendor = f['data'];
            console.log(this.vendor)
            this.getBase64ImageFromUrl(this.vendor['logo']).then(a => {
              this.photo = a
            })

          })
        })
      }
    })

  }


  async pdf(x) {
    console.log('pdf')
    console.log(x)
    console.log(this.vendor?.vendors_remark)
    let i = 0
    var tag = document.createElement("div");

    let temp = '';

    this.order.products.forEach((element, i) => {
      i += 1
      temp += `<tr style=" background: white; font-weight: 700;">
            <td
              style="padding: 5px; font-size: 14px; color: #000; text-align: center; border: 1px solid #fff;">
              ` + (i) + `</td>
            <td style="padding: 5px; font-size: 14px; color: #000; border: 1px solid #fff;">` + element.name + `
            </td>
            <td
              style="padding: 5px; font-size: 14px; color: #000; text-align: center; border: 1px solid #fff;">
              ` + element.qty + `</td>
            <td
              style="padding: 5px; font-size: 14px; color: #000; text-align: center; border: 1px solid #fff;">
              ` + element.price.toFixed(2) + `</td>
            <td
              style="padding: 5px; font-size: 14px; color: #000; text-align: center; border: 1px solid #fff;">
              ` + (element.sst ? (element.price * (this.order['sst'] / 100)).toFixed(2) : 0) + `</td>
            <td
              style="padding: 5px; font-size: 14px; color: #000; text-align: center; border: 1px solid #fff;">
              ` + ((element.price * element.qty) + (element.sst ? (element.price * (this.order['sst'] / 100)) * element.qty : 0)).toFixed(2) + `</td>
          </tr>`
    });

    tag.innerHTML = `
      <div style="padding: 20px; color: #000; width: 100%;">

        <div style="display: flex; align-items: center; justify-content: space-between;">
          ${this.vendor?.logo ? `<img src="${this.photo}" style="max-width: 80px; height: auto; object-fit: contain;">` : ``}
          <div style="margin-left: auto;">
            <span style="font-weight: bold;">${this.type === 'inv' ? 'Invoice' : 'Quotation'} No: </span>${this.type === 'inv' ? this.order?.invoice_id : this.order?.quo_id}
          </div>
        </div>

        <div style="font-size: 16px; max-width: 70%; margin-top: 10px;">
          <div style="font-weight: bold;">` + (this.vendor?.company_name ? this.vendor.company_name : this.order.vendor_name) + `</div>
          ${this.vendor?.reg ? `<div style="font-size: 16px;">Com Reg.No: ${this.vendor.reg}</div>` : ``}
          ${this.vendor?.sstno ? `<div style="font-size: 16px;">SST No: ${this.vendor.sstno}</div>` : ``}
          <div style="margin-top: 6px;">` + this.order.vendor_address + `</div>
          <div style="margin-top: 6px;">+` + this.order.vendor_phone + `</div>
          ${this.vendor?.company_email ? `<div style="font-size: 16px;">${this.vendor.company_email}</div>` : ``}
        </div>

        <hr style="background: black; margin-block: 10px;">

        <div
          style="display: flex; align-items: center; justify-content: space-between; margin-top: 0px; margin-bottom: 6px;">
          <div>Customer :</div>
          <div>Date</div>
        </div>

        <div style="display: flex; font-size: 16px;">
          <div style="flex: 50%;">
            <div>` + ( this.order.invoice_name || this.order.user_name )+ `</div>
            <div>` + ( this.order.invoice_contact || this.order.buyer_contact ) + `</div>
            <div style="margin-top: 6px;">` + this.order.car_plate + `</div>
            <div>` + this.order.car_modal + `</div>
          </div>
          <div style="text-align: end; flex: 50%;">
            ${this.datepipe.transform(this.order.date, 'dd MMM yyyy')}
          </div>
        </div>

        <table style="border-collapse: collapse; width: 100%; margin-top: 20px;">
          <tr style="color: #000;">
            <th
              style="border: 1px solid #FFF; text-align: center; padding: 5px; font-size: 12px; text-align: center; background: #E0E0E0; color: #000;">
              No</th>
            <th style="border: 1px solid #FFF; padding: 5px; font-size: 12px; background: #E0E0E0; color: #000;">Product
            </th>
            <th
              style="border: 1px solid #FFF; text-align: center; padding: 5px; font-size: 12px; text-align: center; background: #E0E0E0; color: #000;">
              Qty</th>
            <th
              style="border: 1px solid #FFF; text-align: center; padding: 5px; font-size: 12px; text-align: center; background: #E0E0E0; color: #000;">
              U/P <div>(RM)</div>
            </th>
            <th
              style="border: 1px solid #FFF; text-align: center; padding: 5px; font-size: 12px; text-align: center; background: #E0E0E0; color: #000;">
              SST 8%<div>(RM)</div>
            </th>
            <th
              style="border: 1px solid #FFF; text-align: center; padding: 5px; font-size: 12px; text-align: center; background: #E0E0E0; color: #000;">
              Total <div>(RM)</div>
            </th>
          </tr>
          ` + temp + `
      </table>

      <hr style="background: black; margin-bottom: 10px;">

      <div style ="display: flex; justify-content: flex-end; " >
        <div style="min-width: 180px; margin: 10px 0; gap: 5px; display: flex; flex-direction: column; font-size: 16px;" >
              <div style="display: flex; align-items: center; justify-content: space-between;padding: 0px 15px;" >
                <div>Subtotal </div>
                <div>` + (this.getsubtotal() - this.getsst()).toFixed(2) + ` </div>
              </div>
              <div style = "display: flex; align-items: center; justify-content: space-between;padding: 0px 15px;" >
                <div>SST </div>
                <div>` + this.getsst().toFixed(2) + ` </div>
              </div>
              <div style = "display: flex; align-items: center; justify-content: space-between; padding: 0px 15px;" >
                <div>Voucher(-) </div>
                <div>` + (this.vouchercounter(this.order)  + this.order.voucher_discount2).toFixed(2) + ` </div>
              </div>
              <div style = "display: flex; align-items: center; justify-content: space-between; padding: 0px 15px;" >
                <div>Discount(-) </div>
                <div>` + (this.order.offer || 0).toFixed(2) + ` </div>
              </div>
              <div style = "display: flex; align-items: center; justify-content: space-between; padding: 0px 15px;" >
                <div>Rounding </div>
              <div>` + (this.rounding((this.getsubtotal() - this.order.offer - this.vouchercounter(this.order) - this.order.voucher_discount2))
        - (this.getsubtotal() - this.order.offer - this.vouchercounter(this.order) - this.order.voucher_discount2)).toFixed(2) + ` </div>
      </div>
      <div style = "display: flex; align-items: center; justify-content: space-between; font-weight: 600; background:#D9D9D9; padding: 10px 15px;" >
          <div>Total Payable </div>
          <div>` + this.rounding((this.getsubtotal() - this.order.offer - this.vouchercounter(this.order)  - this.order.voucher_discount2)).toFixed(2) + ` </div>
      </div>
        </div>
        </div>
        <div style = "width: 100%; min-height: 80px; padding: 5px; font-size: 16px; 
         color: #000; font-weight: 600; border: 1px solid #000; color: black" >` + this.order.remark + ` </div>
         <br>
         ${this.vendor?.vendors_remark ? `<div style="font-size:16px; white-space: pre-line; color:black">${this.vendor.vendors_remark}</div>` : ``}
    </div>
    </div>`
    var opt = {
      margin: [1, 0.5],
      filename: 'myfile.pdf',
      image: { type: 'png', quality: 1 },
      html2canvas: { scale: 1, useCORS: true, dpi: 72 },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    // let test: any=await this.convertImage('https://i.ibb.co/ctQ3f4f/cheehian-01.png')

    html2pdf().from(tag).set(opt).outputPdf().then(async (pdf) => {

      const pdfDoc = await PDFDocument.load('data:application/pdf;base64,' + btoa(pdf) + '#toolbar=0')
      // const pngImage=await pdfDoc.embedPng(test)

      const pages = pdfDoc.getPages()
      for (let i = 0; i < pages.length; i++) {
        const firstPage = pages[i]
        // firstPage.drawImage(pngImage, {
        //   x: 20,
        //   y: 780
        // })

        firstPage.drawText('Page ' + (i + 1) + '/' + pages.length, {
          x: 275,
          y: 10,
          size: 8
        })
      }
      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });

      var link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = ( this.order.invoice_name || this.order.user_name ) + ".pdf";
      link.click();
    })

  }

  async receiptpdf() {
    console.log('receiptpdf')
    let i = 0
    var tag = document.createElement("div");
    let temp = '';

    tag.innerHTML = `    <div style="background-color: white; width: 100%; 
    min-height: 100%; overflow-x: scroll; padding: 20px;">
  
        <div style="border: 1px solid #333; padding: 15px; color: black;">
  
          <div style="display: flex; justify-content: space-between;">
            <div>
              <div>` + this.order.user_name + `</div>
              <div>+` + this.order.user_contact + `</div>
            </div>
            <div style="font-weight: bold;"> No. ` + (this.order.receipt_number || 'None') + `</div>
          </div>
  
          <div style="margin-top: 20px;">
            <span style="font-weight: bold; width: 150px;">Amount:</span> RM ` + this.amounter(this.order.amount_actual) + `
            (` + this.numberToWords(this.order.amount_actual) + ` Only)
          </div>
          <div style="margin-top: 20px;">
            <span style="font-weight: bold; width: 150px;">Payment Method:</span>` + this.capitalizeFirstLetter(this.order.type) + `
          </div>
          <div style="margin-top: 20px;">
            <span style="font-weight: bold; width: 150px;">Invoice No:</span>` + this.order.invoice_id + `
          </div>
          <div style="margin-top: 20px;">
            <span style="font-weight: bold; width: 150px;">Payment Remark:</span>` + this.order.payment_remark + `
          </div>
          <div style="margin-top: 20px;">
            <span style="font-weight: bold; width: 150px;">Issue By:</span>` + this.order.vendor_name + `
          </div>
  
        </div>
  
      </div>`

    var opt = {
      margin: [1, 0.5],
      filename: 'myfile.pdf',
      image: { type: 'png', quality: 1 },
      html2canvas: { scale: 1, useCORS: true, dpi: 72 },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    // let test: any=await this.convertImage('https://i.ibb.co/ctQ3f4f/cheehian-01.png')

    html2pdf().from(tag).set(opt).outputPdf().then(async (pdf) => {

      const pdfDoc = await PDFDocument.load('data:application/pdf;base64,' + btoa(pdf) + '#toolbar=0')
      // const pngImage=await pdfDoc.embedPng(test)

      const pages = pdfDoc.getPages()
      for (let i = 0; i < pages.length; i++) {
        const firstPage = pages[i]
        // firstPage.drawImage(pngImage, {
        //   x: 20,
        //   y: 780
        // })

        firstPage.drawText('Page ' + (i + 1) + '/' + pages.length, {
          x: 275,
          y: 10,
          size: 8
        })
      }
      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });

      var link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = "Receipt.pdf";
      link.click();
    })

  }

  async quoorinvpdf(x) {
    console.log('quoorinvpdf')
    let temp = ''
    this.order.products.forEach((data, i) => {
      temp += `
      <tr style="background: #c9c9c9; font-weight: 700;">
          <td style="padding: 5px; font-size: 14px; color: #000; font-weight: 600; text-align: center; border-bottom: 1px solid #000; border: 1px solid #000; text-align: center;">${i + 1}</td>
          <td style="padding: 5px; font-size: 14px; color: #000; font-weight: 600; text-align: center; border-bottom: 1px solid #000; border: 1px solid #000; text-align: center;">${data.name}</td>
          <td style="padding: 5px; font-size: 14px; color: #000; font-weight: 600; text-align: center; border-bottom: 1px solid #000; border: 1px solid #000; text-align: center;">${data.qty}</td>
          <td style="padding: 5px; font-size: 14px; color: #000; font-weight: 600; text-align: center; border-bottom: 1px solid #000; border: 1px solid #000; text-align: center;">${data.price}</td>
          <td style="padding: 5px; font-size: 14px; color: #000; font-weight: 600; text-align: center; border-bottom: 1px solid #000; border: 1px solid #000; text-align: center;">${data.sst ? (data.price * (this.order['sst'] / 100)).toFixed(2) : 0}</td>
          <td style="padding: 5px; font-size: 14px; color: #000; font-weight: 600; text-align: center; border-bottom: 1px solid #000; border: 1px solid #000; text-align: center;">${data.price * data.qty}</td>
        </tr>
       `
    });
    var tag = document.createElement("div");
    tag.innerHTML = `
 
    <style>
      @import url('https://fonts.cdnfonts.com/css/bank-gothic');
      @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@700&display=swap');
      @import url('https://fonts.googleapis.com/css2?family=Almarai:wght@700&family=Roboto&display=swap');
    </style>
   
    <div style="background-color: white; width: 100%; height: 100%; ">
    <div
    style="display: flex; align-items: center; justify-content: space-between; background-color: #0051c8; padding: 10px; color:white; ">
    <div style=" font-size: 26px; ">FORCAR</div>
    <div style="font-size: 18px">${this.type === 'quo' ? this.translate.instant('locale.Quotation') : this.translate.instant('locale.Invoice')}
    </div>
  </div>

  <div style="width: 100%; padding: 20px; color: #000; font-weight: 700;">
      <div style="width: 100%; display: flex; align-items: center; justify-content: space-between; flex-wrap: wrap;">
        <div style="display: flex; align-items: center; gap: 5px">
          <div>${this.type === 'quo' ? this.translate.instant('locale.Quotation') : this.translate.instant('locale.Invoice')} ID: </div>
          <div>${this.type === 'quo' ? (this.order.quo_id || this.order.quotation_id) : this.order.invoice_id}</div>
        </div>

        <div style="display: flex; align-items: center; gap: 5px">
          <div>${this.type === 'quo' ? this.translate.instant('locale.Quotation') : this.translate.instant('locale.Invoice')} ${this.translate.instant('locale.Date')}: </div>
          <div>${this.datepipe.transform(this.order.date, 'dd/MM/yyyy')}</div>
        </div>
      </div>

      <div style="padding-top: 40px; display: flex; flex-direction: column; gap: 30px">
        <div style="display: flex; flex-direction: column; gap: 15px">
          <div style="font-size: 16px">${this.translate.instant('locale.Service provided by')}:</div>
          <div style="font-size: 14px; max-width: 260px; font-weight: 600;">
            <div style="font-size: 14px; color: black; ">${this.order.vendor_name}</div>
            <div style="font-size: 12px; color: black; margin-top: 5px;">${this.order.vendor_address}</div>
          </div>
        </div>

        <div style="display: flex; flex-direction: column; gap: 15px">
          <div style="font-size: 16px">${this.translate.instant('locale.Issued to')}:</div>
          <div
            style="font-size: 14px; max-width: 260px; font-weight: 600; display: flex; flex-direction: column; gap: 5px">
            <div>${this.order.user_name} (${this.order.buyer_contact})</div>
            <div>${this.order.car_modal}
            ${this.order.car_color ? '<span>, ' + this.order.car_color + '</span>' : ''}
            ${this.order.car_year ? '<span>, ' + this.order.car_year + '</span></div>' : ''}
          </div>
        </div>
      </div>

      <table style="border: 1px solid #000; text-align: center; border-collapse: collapse; width: 100%; margin-top: 40px;">
        <tr style="background: #c9c9c9; font-weight: 700;">
          <th style="padding: 5px; font-size: 14px; color: #000; font-weight: 600; text-align: center; border-bottom: 1px solid #000; border: 1px solid #000; text-align: center;">${this.translate.instant('locale.No')}.</th>
          <th style="padding: 5px; font-size: 14px; color: #000; font-weight: 600; text-align: center; border-bottom: 1px solid #000; border: 1px solid #000; text-align: center;">${this.translate.instant('locale.Description')}</th>
          <th style="padding: 5px; font-size: 14px; color: #000; font-weight: 600; text-align: center; border-bottom: 1px solid #000; border: 1px solid #000; text-align: center;">${this.translate.instant('locale.Quantity')}</th>
          <th style="padding: 5px; font-size: 14px; color: #000; font-weight: 600; text-align: center; border-bottom: 1px solid #000; border: 1px solid #000; text-align: center;">${this.translate.instant('locale.Unit')}<div>(RM)</div></th>
          <th style="padding: 5px; font-size: 14px; color: #000; font-weight: 600; text-align: center; border-bottom: 1px solid #000; border: 1px solid #000; text-align: center;">SST <div>(RM)</div></th>
          <th style="padding: 5px; font-size: 14px; color: #000; font-weight: 600; text-align: center; border-bottom: 1px solid #000; border: 1px solid #000; text-align: center;">${this.translate.instant('locale.Total')} <div>(RM)</div></th>
        </tr>
        `+ temp + `
      </table>

      <div style="padding-top: 30px; display: flex; flex-direction: column; 
        gap: 4px; font-size: 18px; font-weight: 700; color: #000;">
        <div style="display: flex; align-items: center; gap: 5px">
          <div style="width: 100px;">${this.translate.instant('locale.Sub-total')}</div>:
          <div>${this.currency.transform((this.getsubtotal() - this.getsst()), 'RM ')}</div>
        </div>
        ${this.getsst() ? "<div style='display: flex; align-items: center; gap: 5px'><div style='width: 100px;'>SST</div>:<div>" + this.currency.transform(this.getsst(), 'RM ') + "</div></div>" : ''}
        ${this.vouchercounter(this.order) ? "<div style='display: flex; align-items: center; gap: 5px'><div style='width: 100px;'>" + this.translate.instant('locale.Voucher Discount') + "</div>:<div>" + this.currency.transform(this.vouchercounter(this.order), 'RM ') + "</div></div>" : ''}
        ${this.order.offer ? "<div style='display: flex; align-items: center; gap: 5px;'><div style='width: 100px;'>" + this.translate.instant('locale.Discount') + "</div>:<div>" + this.currency.transform(this.order.offer, 'RM ') + "</div></div>" : ""}
        <div style="display: flex; align-items: center; gap: 5px">
          <div style="width: 100px;">${this.translate.instant('locale.Total')}</div>:
          <div>${this.currency.transform((this.getsubtotal() - this.order.offer - this.vouchercounter(this.order)), 'RM ')}</div>
        </div>
      </div>

      ${this.order.remark ? "<div style='margin-top: 50px; width: 100%; height: 80px; padding: 5px; font-size: 16px; color: #000; font-weight: 600; border: 1px solid #000;'>" + this.translate.instant('locale.Remark') + ": " + this.order.remark + "</div>" : ""}

    </div>
            `

    var opt = {
      margin: [1, 0.5],
      filename: 'myfile.pdf',
      image: { type: 'png', quality: 1 },
      html2canvas: { scale: 1, useCORS: true, dpi: 72 },
      jsPDF: { unit: 'in', format: 'a4', orientation: 'portrait' }
    };

    html2pdf().from(tag).set(opt).outputPdf().then(async (pdf) => {

      const pdfDoc = await PDFDocument.load('data:application/pdf;base64,' + btoa(pdf) + '#toolbar=0')
      // const pngImage=await pdfDoc.embedPng(test)

      const pages = pdfDoc.getPages()
      for (let i = 0; i < pages.length; i++) {
        const firstPage = pages[i];

        firstPage.drawText('Page ' + (i + 1) + '/' + pages.length, {
          x: 275,
          y: 10,
          size: 8
        })
      }
      const pdfBytes = await pdfDoc.save()
      const blob = new Blob([pdfBytes], { type: 'application/pdf' });

      var link = document.createElement("a");
      link.href = window.URL.createObjectURL(blob);
      link.download = this.order['buyer_name'] + ".pdf";
      link.click();
    })

  }

  getsubtotal() {
    return (this.order?.products || []).reduce((a, b) => a + ((b['price'] + (b['sst'] ? (b['price'] * (this.order['sst'] / 100)) : 0)) * b['qty']), 0);
  }

  getsst() {
    return (this.order?.products || []).reduce((a, b) => a + ((b['sst'] ? (b['price'] * (this.order['sst'] / 100)) : 0) * b['qty']), 0);
  }

  vouchercounter(x) {
    return (x['voucher_name'] ? (x['voucher_type'] == 'Amount' ? x['voucher_discount'] : ((x['price'] - this.order.voucher_discount2) * x['voucher_discount'] / 100)) : 0)
  }


  numberToWords(amount: number): string {
    const units = ['', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine'];
    const teens = ['eleven', 'twelve', 'thirteen', 'fourteen', 'fifteen', 'sixteen', 'seventeen', 'eighteen', 'nineteen'];
    const tens = ['', 'ten', 'twenty', 'thirty', 'forty', 'fifty', 'sixty', 'seventy', 'eighty', 'ninety'];

    function convertLessThanThousand(n: number): string {
      if (n === 0) {
        return '';
      } else if (n < 10) {
        return units[n];
      } else if (n < 20) {
        return teens[n - 11];
      } else if (n < 100) {
        return tens[Math.floor(n / 10)] + ' ' + convertLessThanThousand(n % 10);
      } else {
        return units[Math.floor(n / 100)] + ' hundred ' + convertLessThanThousand(n % 100);
      }
    }

    function convertToWords(n: number, isSen: boolean): string {
      if (n === 0) {
        return '';
      } else {
        return convertLessThanThousand(n) + (isSen ? ' sen' : ' ringgit');
      }
    }

    const ringgit = Math.floor(amount);
    const sen = Math.round((amount - ringgit) * 100);

    let result = '';

    if (ringgit > 0) {
      result += convertToWords(ringgit, false);
    }

    if (sen > 0) {
      if (ringgit > 0) {
        result += ' and ';
      }
      result += convertToWords(sen, true);
    }

    return result.trim();
  }

  amounter(x) {
    return ((x || '').toString()).replace(/\d{1,3}(?=(\d{3})+(?!\d))/g, "$&,")
  }

  capitalizeFirstLetter(inputString: string): string {
    return (inputString || '').charAt(0).toUpperCase() + (inputString || '').slice(1);
  }

  async getBase64ImageFromUrl(imageUrl) {
    console.log(imageUrl)
    var res = await fetch(imageUrl);
    var blob = await res.blob();

    return new Promise((resolve, reject) => {
      var reader = new FileReader();
      reader.addEventListener("load", function () {
        // this.photo
        console.log(reader.result)

        resolve(reader.result);
      }, false);

      reader.onerror = () => {
        return reject(this);
      };
      reader.readAsDataURL(blob);
    })
  }

}
