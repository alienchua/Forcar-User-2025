import { HttpClient } from '@angular/common/http';
import { Component, OnInit } from '@angular/core';
import { NavController } from '@ionic/angular';
import { TranslateService } from '@ngx-translate/core';
@Component({
  selector: 'app-forsupporttowingcall',
  templateUrl: './forsupporttowingcall.page.html',
  styleUrls: ['./forsupporttowingcall.page.scss'],
  standalone: false
})
export class ForsupporttowingcallPage implements OnInit {

  constructor(
    public nav: NavController,
    public translate: TranslateService,
    private http: HttpClient
  ) { }

  hotline = [];

  ngOnInit() {
    this.http.get('https://api.forcar.com.my:3000/appGetAllHotlines').subscribe(async (a) => {
      this.hotline = await a['data'];
      console.log(this.hotline)
    })

  }

  phonecall(x: any) {
    // console.log(x)
    window.open(`tel:${x}`, '_system')
  }

  alphabetical(x) {
    return x.sort((a, b) => {
      if (a.name < b.name) {
        return -1;
      }
      if (a.name > b.name) {
        return 1;
      }
      return 0;
    })
  }

}
