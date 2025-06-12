import { Injectable } from '@angular/core';
import { throwError, Observable } from 'rxjs';
import { map, catchError } from 'rxjs/operators';
// import { NgxSpinnerService } from 'ngx-spinner';
import * as CryptoJS from 'crypto-js';
import * as moment from 'moment';
import { ValidatorFn, Validators, AbstractControl } from '@angular/forms';
import { Router } from '@angular/router';
import { HttpClient, HttpHeaders, HttpErrorResponse } from '@angular/common/http';
import { AeSToasterService } from '@adrenalinesystems/aesmaxcontrols'
import { AeSLoadingBarService } from '@adrenalinesystems/aesmaxcontrols'
// import { searchfilter } from '../main/search-filter/search-filter.component'
import { AeSPopupService } from '@adrenalinesystems/aesmaxcontrols';
// import {  AesonbehalfOfComponent } from '@adrenalinesystems/aesmaxcontrols'

import { DialogType } from '@adrenalinesystems/aesmaxcontrols'
// import * as $ from 'jquery';
declare var word: any;

interface ICallback {
  (value?: boolean): void;
}


interface HttpCallback {
  (Apiresult?: any): void;
}
export interface intMLMObject {
  LanguageCode: string;
  MLMObject: any;
}
@Injectable({
  providedIn: 'root'
})

export class CommonService {
  DynamicFlag: boolean = false;
  Disabled: boolean = false;
  MIS_URL: any;
  Report_URL: any;
  APPROVAL_URL: any;
  DynamicSavedValue: any = [];
  SelectionBoxoptionsBinding: any = [];
  ParentChileArr: any = [];
  dynamicfieldValues: any = [];
  ExitURL: any;
  USER_TOKEN: any;
  USER_TOKEN_SUMMARY: any;
  TempToken: any;
  MailData: any = [];  public MLMObjectArray: intMLMObject[] = [];
  public LanguageCode: string = 'ENG'
  ApproveCommentsData: any = [];
  public Session_Storage_Token_key: string = 'TOKEN';
  FileTypeConfigDisplayValue: any;
  FileTypeConfigValue: any;
  NoImageLink: any;
  AFDV2_URL: any;
  ChatDiv: boolean = false;
  public DATE_FORMAT1 = 'dd-MMM'
  detectMob() {
    //alert(navigator.userAgent);
    const toMatch = [
      /Android/i,
      /webOS/i,
      /iPhone/i,
      /iPad/i,
      /iPod/i,
      /BlackBerry/i,
      /Mobile/i,
      /Windows Phone/i
    ];
    return toMatch.some((toMatchItem) => {
      return navigator.userAgent.match(toMatchItem);
    });
  }
  DoControlVisibilityCheck(controlsModelList: any): any {
    debugger;
    controlsModelList.forEach((element:any) => {
      let objControl;
      objControl = document.getElementById(element.ControlID);
      if (objControl) {
        if (element.ControlType == 5) {
          (objControl as HTMLInputElement).disabled = true;
          (objControl as HTMLInputElement).checked = true;
        } else {
          alert(objControl);
        }
      }
    });
  }
  ObjMLM: any = [];
  overdatadetails: any = {};
  dynamicsectiondetails: any = [];
  result: boolean = false;
  validation: any;
  SSRS_URL: any;
  private URL: any = null;
  private Label: any = null;
  SSRS_FOLDER_NAME: any;
  public DynamicData: any = [];
  FormDir: any = 'ltr'; //ltr
  TempCalendarID: any;
  ChangedToken: any;


  constructor(private router: Router, private toaster: AeSToasterService, private AeSLoadingBar: AeSLoadingBarService, private Popup: AeSPopupService,
    private http: HttpClient) {
    if (this.getAdrCookie("CDir") != "") {
      this.FormDir = ''
      this.FormDir = this.getAdrCookie("CDir");
    }
    this.USER_TOKEN = sessionStorage.getItem(this.Session_Storage_Token_key);
    // this.switchLanguage(this.FormDir.toUpperCase());
  }


  // getAdrCookie(cname) {
  //   var name =
  //     cname + "=";
  //   var ca =
  //     document.cookie.split(";");
  //   for (var
  //     i = 0;
  //     i < ca.length;
  //     i++) {
  //     var c =
  //       ca[i];
  //     while (c.charAt(0) ==
  //       " ") c =
  //         c.substring(1);

  //     if (c.indexOf(name) != -1)
  //       return c.substring(name.length,
  //         c.length);
  //   }
  //   return "";
  // }

  switchLanguage(languageDirection: string) {
    if (languageDirection === "LTR") {
      const htmlElement = document.getElementsByTagName("html")[0];
      const htmDirElement = document.getElementById('htmDir');
      
      if (htmlElement && htmDirElement && htmlElement.hasAttribute("dir")) {
        htmDirElement.setAttribute('href', 'assets/css/ltr.css');
        htmlElement.setAttribute("dir", "ltr");
      }
    } else if (languageDirection === "RTL") {
      const htmlElement = document.getElementsByTagName("html")[0]; 
      const htmDirElement = document.getElementById('htmDir');

      if (htmlElement && htmDirElement && htmlElement.hasAttribute("dir")) {
        htmDirElement.setAttribute('href', 'assets/css/rtl.css');
        htmlElement.setAttribute("dir", "rtl");
        // $('#mCSB_1_container').attr('dir', 'rtl'); 
      }
    }




    this.GetApiUrl1();

  }

  public GetURL(): any {
    return this.URL;
  }
  public SetURL(Input: any) {
    this.URL = Input;
  }
  public SetLabels(Input: any) {
    this.Label = Input;
  }
  public GetLabels(): any {
    return this.Label;
  }
  // Basic Settings...
  cid = "ADRENALINMAX";  //
  public static USER_TOKEN: any; public LANGUAGE = "en";

  public API_URL = "http://aes470/PMS_API/";                          //"https://freetrial.myadrenalin.com/PMS_API/";       // "http://peapp02/PMS-API/"; 

  public CORE_API_URL: string | undefined;                                      //"https://freetrial.myadrenalin.com/COREAPI/";

  public MASTERS_URL = "http://aes470/MastersApi/";                                      //"https://freetrial.myadrenalin.com/COREAPI/";

  public DATE_FORMAT = 'dd-MMM-yyyy';
  public Date_Time_Format = 'dd-MMM-yyyy, h:mm a';

  public DATE_FORMAT_PICKER = 'DD-MMM-YYYY';

  public DATE_FORMAT_CHAT = 'DD-MMM-YYYY';
  public FORMATTED_DATE_FORMAT_PICKER = 'YYYY-MM-DD HH:mm:ss'

  public Date_time_hour = 'dd-MMM-yyyy HH:mm'

  public HOUR_FORMAT_CHAT = 'hh:mm a';

  public UTC_CHAT_FORMAT = "'MMM': '+0530'";
  public GetDynamicURL: string = "/DynamicFields/GetDynamicFieldValues";
  public GetDynamicFieldURL: string = "DynamicFields/GetDynamicField"
  public onbehalfEmployee = "";
  // Token based..

  GenerateToken() {
    //debugger;
    let USER_TOKEN = "";
    const _QueryStringToken = this.GetQueryString("Token", window.location.href);
    USER_TOKEN = _QueryStringToken ? unescape(_QueryStringToken) : "";
    if (!USER_TOKEN || USER_TOKEN === "null") {
      const storedToken = sessionStorage.getItem(this.Session_Storage_Token_key);
      USER_TOKEN = storedToken || "";
    }
    //adr001
    this.GetApiUrl1();
    return USER_TOKEN;// == "null" ? "sH0rAfUMDH7dKR4P/ToedOWQBjVjfeP6Zxv/Cy++fSsUnU6eAkofskSYBjk1Ld5dwm87y5NZj5tSCWofTGxWCZmH97wioNEBiRdHm4y2HUaugi1K1HpUPeP7/31fm2Vx8WogqRmi2LSQ/fhAmPd02PyWj6WeQNLxzNR3zWtfnmFLNkyoH62Q6QrrdVfqyyva+Nmk2GtX6ibsDvSXzX0o1hrNWN/m+QzWrlPZ2Al6EZ1/5vFzxfAio/yymnXyAZkVnfSZdKjTAjcGX+b3kYmOQJrFJRaKsg7n9L+/dTnnbgIpinoChMceYFzrVaNsPJw1+3NfEFM4yFDhUHAMzK93S3FKxIzKtBAcWzeCsERPuak8aog8OJ3URmFUyQild836Q4oK/uAgQnD+Ejwif3A+NreaX7SUB/XaOvK8XFOnjlB/HDnccmlOOT8yJ/1mDfXDCnPOEJQf6gLDJu47a5T6cad7nlfxqPBRojt4asfR/wUEjTWHD+pURAjrA1pCVKka+TJnVm5Yd/QYNya71Wuq2CdsXbKisGdrzbU+0yVIOkrShwJJr1oKDr0enHdeniSA" : USER_TOKEN;
  }

  GetApiUrl1() {
    // this.GetApiUrl().subscribe(data => {
    //   // console.log("Data 1",data);
    //   this.CORE_API_URL = data.MAXCORE_API_URL;
    //   this.API_URL = data.API_URL;
    //   this.MASTERS_URL = data.MASTERS_URL;
    //   this.SSRS_URL = data.REPORTSERVERURL;
    //   this.AFDV2_URL = data.MAX_AFD_URL;
    //   // this.SSRS_FOLDER_NAME = data.REPORTSERVERFOLDER;
    //   // this.NoImageCall();
    // },
    //   err => {
    //     console.log('error: ', err);
    //   })
    this.GetApiUrl();
  }

  GetApiUrl() {
    let Data = this.get("assets/config/config.json");
    return Data;
  }
  GetQueryString(field: string, url: string) {
    var href = url ? url : window.location.href;
    var reg = new RegExp('[?&]' + field + '=([^&#]*)', 'i');
    var string = reg.exec(href);
    return string ? string[1] : null;
  }

  GotoLandPage() {
    this.router.navigate([''], { queryParams: { Token: this.GenerateToken() } });
  }
  // getLabelJSON() {
  //   var ParameterDyna = {
  //     PostData: {
  //       Token: this.GenerateToken(),
  //       "ModuleCode": ["PACE", "CGEN"]
  //     },
  //     Url: this.CORE_API_URL + 'MLM/GetLabelBasedOnModuleCode'
  //   }
  //   var Data = this.PostService(ParameterDyna, (result: any): void => {
  //     return Data;
  //   })
  // }
  //to take myself value
  getCookie(name: string) {
    let ca: Array<string> = document.cookie.split(';');
    let caLen: number = ca.length;
    let cookieName = `${name}=`;
    let c: string;
    for (let i: number = 0; i < caLen; i += 1) {
      c = ca[i].replace(/^\s+/g, '');
      if (c.indexOf(cookieName) == 0) {
        return c.substring(cookieName.length, c.length);
      }
    }
    return '';
  }


  //file types allowed
  GetFileTypeConfig() {

    var ParameterDyna = {
      PostData: {
        Token: this.USER_TOKEN, MODULE_CODE: "CORE",
        CONFIG_KEY: "SUPPORTED_FILES"
      },
      Url: this.CORE_API_URL + 'Configuration/GetConfigValue'
    }
    this.PostService(ParameterDyna, (result: any): void => {

      if (result != null) {
        if (result.IsValid) {
          if (result.Data != null && result.Data.length > 0 && result.Data[0].length > 0) {
            // this.FileTypeConfigDisplayValue = this.Label.PACE_RVW_RFSize.split("~")[0] +' '+ this.FileSize +' '+this.Label.PACE_RVW_RFType.split("~")[0] +' '+ result.Data[0];
            let mlm = this.Label.CORE_GEN_lblFlFrmtN.replace("{0}", "1").split("~")[0];
            this.FileTypeConfigDisplayValue = mlm.replace("{1}", result.Data[0]);
            this.FileTypeConfigValue = result.Data[0].split(",");
            console.log("this.FileTypeConfigValue", this.FileTypeConfigValue)


          }
        }
      }
    }, this);
  }
  get(url: string) {
    return this.http.get(url).
      pipe(map((response: any) => {
        let data = response;
        data["API_URL"] = this.getSubdomainURL(data["API_URL"]);
        data["CORE_API_URL"] = this.getSubdomainURL(data["MAXCORE_API_URL"]);
        data["MASTERS_URL"] = this.getSubdomainURL(data["MASTERS_URL"]);
        data["REPORTSERVERURL"] = this.getSubdomainURL(data["MAXCORE_API_URL"]);
        data["MIS_URL"] = this.getSubdomainURL(data["MAXCORE_API_URL"]);
        data["Report_URL"] = this.getSubdomainURL(data["MAXCORE_API_URL"]);
        data["APPROVAL_URL"] = this.getSubdomainURL(data["MAXCORE_API_URL"]);
        data["ExitURL"] = this.getSubdomainURL(data["ExitURL"]);
        this.AFDV2_URL = this.getSubdomainURL(data["MAX_AFD_URL"]);
        return data;

      })
        , catchError(error => {
          // this.spinner.hide();
          // this.AeSLoadingBar.Hide();
          this.AlertError("Something went wrong!");
          return throwError(error);
        }))

  }
  getAdrCookie(cname: string) {
    var name = cname + "=";
    var ca = document.cookie.split(";");
    for (var i = 0; i < ca.length; i++) {
      var c = ca[i];
      while (c.charAt(0) == " ") c = c.substring(1);
      if (c.indexOf(name) != -1) return c.substring(name.length, c.length);
    }
    return "";
  }

  GetMLM(ModuleCodes: any) {
    this.GetApiUrl1();
    let CompanyId = sessionStorage.getItem("COMPANY_ID");
    let Language = this.getAdrCookie("CLang");
    if (CompanyId == null || CompanyId == '' || typeof CompanyId == 'undefined')
      CompanyId = "ADRENALINMAX";
    if (Language == null || Language == '' || typeof Language == 'undefined')
      Language = "ENG";
    var ParameterDyna = {
      PostData: {
        CompanyId: CompanyId,
        Language: Language,
        ModuleCodes: ModuleCodes
      },
      Url: this.CORE_API_URL + "MLM/GetMLMLable"//this.CORE_API_URL + this.GetMLMLabel
    }
    let strRes = this.http.get(ParameterDyna.Url + "/?CompanyId=" + CompanyId + "&Language=" + Language + "&ModuleCodes=" + JSON.stringify(ParameterDyna.PostData.ModuleCodes));

    return strRes;
  }

  //sk changes
  GetRoleMapMLMkeys(FormCodes: any, Token: any) {
    var ParameterDyna = {
      PostData: {
        Token: Token,
        FormCodes: FormCodes
      },
      Url: this.CORE_API_URL + "MLM/GetRoleMapMLMkeys"
    }
 
    let strRes = this.http.post(ParameterDyna.Url, ParameterDyna.PostData);
    return strRes;
  }
 
  //sk changes
  GetbasetofileconverterLetr(FileData: any, FileType: any, FileName: any) {
    let byteCharacters = atob(FileData);
    let byteNumbers = new Array(byteCharacters.length);
    for (var i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }
    let byteArray = new Uint8Array(byteNumbers);
    let blob = new Blob([byteArray], { "type": FileType });
    if ('msSaveBlob' in navigator) {
      let filename = FileName;
      (navigator as any).msSaveBlob(blob, filename);
    } else {
      let link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.setAttribute('visibility', 'hidden');
      link.download = FileName;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
  }

  NoImageCall(event: any) {
    this.NoImageLink = this.getSubdomainURLForThemes() + "/Themes/default/images/No_Image_avatar.png";
    event.target.src = this.NoImageLink;

  }

  getSubdomainURL(Url: string | URL) {
    if (window.location.href.indexOf('localhost') > 0) {
      return Url;
    }
    var hostname = window.location.hostname;
    var protocol = window.location.protocol;
    var u = new URL(String(Url));
    var virtulapath = u.pathname;
    if (window.location.port != '') {
      return protocol + "//" + hostname + ':' + window.location.port + virtulapath;
    }
    return protocol + "//" + hostname + virtulapath;
  }

  getSubdomainURLForThemes() {
    if (window.location.href.indexOf('localhost') > 0) {
      return 'http://peapp08';   //sk
    }
    var hostname = window.location.hostname;
    var protocol = window.location.protocol;
    if (window.location.port != '') {
      return protocol + "//" + hostname + ':' + window.location.port;// + virtulapath;
    }
    return protocol + "//" + hostname;// + virtulapath;
  }
  goLoginPage() {
    sessionStorage.clear();
    this.router.navigate(['/']);
  }

  PostService(Parameters: any, myCalback: HttpCallback, context?: any): void {

    if (this.USER_TOKEN === null || this.USER_TOKEN === undefined || this.USER_TOKEN === '') {
      var exitCookie = this.getAdrCookie("EXIT_DIR");
      if (exitCookie != null && exitCookie != undefined && exitCookie != '') {
        window.location.href = exitCookie;
      }
      else {
        this.goLoginPage();
      }
      return;
    }
    const spin = this.AeSLoadingBar.Show('Loading...');
    if (!Parameters.hasNoLoading) {
      // No need for additional loading indicators since we're using AeSLoadingBar
    }

      this.http.post(Parameters.Url, Parameters.PostData).subscribe((result: any) => {

        if (result.IsValid) {
          // spin.dispose();
          if (spin != null || spin != undefined) {
            spin.dispose();
          }
          if (result['Data'] != null && result['Data'].length != 0)
            myCalback(result);

          if (result["ValidationMessages"] != null && result["ValidationMessages"].length != 0) {
            this.AlertSuccess(result["ValidationMessages"][0]);

            // spin.dispose();
            myCalback(result);

          }
          if (result["Warning"] != null && result["Warning"].length != 0) {
            this.AlertWaring(result["Warning"][0]);
          }
          if (result["ErrorMessage"] != null && result["ErrorMessage"].length != 0) {
            this.AlertWaring(result["ErrorMessage"]);
          }
        }
        else if (result["ErrorMessage"] != null && result["ErrorMessage"].length != 0) {
          spin.dispose();
          this.AlertWaring(result["ErrorMessage"]);
        }
        else {
          spin.dispose();
          myCalback(result);
          if ((result["ValidationMessages"] != null && result["ValidationMessages"].length != 0) || (result["Warning"] != null && result["Warning"].length != 0)) {

            // spin.dispose();
            if ((result["ValidationMessages"] != null && result["ValidationMessages"].length != 0)) {
              this.AlertWaring(result["ValidationMessages"][0]);
            }

            if (result["ValidationMessages"][0] == "Invalid User / Invalid Company / Invalid Token") {
              this.GetApiUrl().subscribe(data => {
                this.ExitURL = data.ExitURL;
                setTimeout(() => {
                  if (window.top) {
                    window.top.location.href = this.ExitURL;
                  } else {
                    window.location.href = this.ExitURL;
                  }
                }, 1500);

              });
            }
            if (result["Warning"][0] == "Invalid User / Invalid Company / Invalid Token") {

              // spin.dispose();
              this.AlertWaring(result["Warning"][0]);
              this.GetApiUrl().subscribe(data => {
                this.ExitURL = data.ExitURL;
                setTimeout(() => {
                  if (window.top) {
                    window.top.location.href = this.ExitURL;
                  } else {
                    window.location.href = this.ExitURL;
                  }
                }, 1500);
              });
            }
            if (result["ErrorMessage"] != null && result["ErrorMessage"].length != 0) {
              this.AlertWaring(result["ErrorMessage"]);
            }
            if (result["Warning"] != null && result["Warning"] != ""
              && result["Warning"][0] != "Invalid User / Invalid Company / Invalid Token"
              && result["Warning"][0] != "Form access is not enabled for this user") {
              let no = this.ObjMLM.CORE_GEN_NbtnNo.split('~');
              let yes = this.ObjMLM.CORE_GEN_NbtnYes.split('~');
              let Isrederiction= result["Warning"][0].split('~');
              // this.ConfirmDialog(result["Warning"][0], yes[0], no[0], (result): void => {
              this.Popup.confirmDialog({ Title: result["Warning"][0].split('~')[0], Text: '', ButtonText: result["Warning"][0].split('~')[1], CloseToolTip: 'Close dialog' }).afterClosed().subscribe(result => {
                if (result) {
                  debugger;
                  Parameters.PostData.isConfirmation = true;
                  this.PostService(Parameters, (result: any): void => {
                    if (result["IsValid"]) {
                      setTimeout(() => {
                
                        if(Isrederiction.length>2)
                        {

                        }
                        else{
                          window.location.href=window.location.href;
                        }
                      }, 1000);
                      if (result['Data'] != null && result['Data'].length != 0)
                        myCalback(result);

                      spin.dispose();
                    }
                  });
                }
              });
            }
            else if (result["Warning"] != null && result["Warning"][0].length > 0) {
              this.AlertWaring(result["Warning"][0]);
            }
            else if (result["ErrorMessage"] != null && result["ErrorMessage"].length != 0) {
              this.AlertError(result["ErrorMessage"]);
            }
          }
        }
        // if (context) {
        //   if (result["UIModelList"]) {
        //     let UIModelList = result["UIModelList"];
        //     for (let index = 0; index < UIModelList.length; index++) {
        //       const element = UIModelList[index];
        //       context[element.ControlID] = element.ControlBindingVal[0];
        //     }
        //   }
        // }

        if (context) {

          if (result["UIModelList"]) {
            let UIModelList = result["UIModelList"];
            for (let index = 0; index < UIModelList.length; index++) {
              const element = UIModelList[index];
              if (element.ControlBindingVal != null && element.ControlBindingVal.length > 0) {
                if (element.ControlType === 6) {
                  (context as any)[element.ControlID] = element.ControlBindingVal[0][0];
                }
                else if (element.ControlType === 1) {
                  (context as any)[element.ControlID] = element.ControlSelectedValue;
                }
                else if (element.ControlType == 5) {
                  (context as any)[element.ControlID] = this.ConversionDate_Fns(element.ControlSelectedValue);

                }
                else {
                  (context as any)[element.ControlID] = element.ControlBindingVal[0];
                }
              }
              else {
                result['Data'][0][element.ControlID] = [];
                (context as any)[element.ControlID] = [];
              }
            }
          }

        }

        // setTimeout(() => {

        //   spin.dispose();
        // }, 3000);
      },
        error => {
          this.AlertError(error);
          // this.spinner.hide();
          //this.AeSLoadingBar.Hide();

        }
      );
  }

  ConversionDate_Fns(dateValues: string | number | Date) {
    var d = new Date(dateValues);
    var month = d.getMonth() + 1;
    var day = d.getDate();
    var output = d.getFullYear() + '-' +
      (month < 10 ? '0' : '') + month + '-' +
      (day < 10 ? '0' : '') + day;
    return output;
  }

  IscheckexistsItem(item: any[], key: string | number, keyval: any, index: string) {
    if (index == "Add") {
      if (item?.find((x: { [x: string]: any; }) => x[key] == keyval)) {
        return true;
      }
    }
    else {
      var selectItem = item.findIndex((x: { [x: string]: any; }) => x[key] === keyval);
      if (selectItem !== Number(index) && selectItem !== -1) {
        return true;
      }
    }
    return false;
  }
  ApproverComments(Cmnts: any) {
    this.ApproveCommentsData.push(Cmnts);
  }

  // ApprovalList(FormCode: string, User_Token: string) {
  //   if (this.API_URL != undefined) {
  //     var ParameterDyna = {
  //       PostData: {

  //         SearchText: "",
  //         Formcode: FormCode,
  //         Token: User_Token
  //       },
  //       Url: this.API_URL + 'Validation/GetEmpWFSPenDtl'
  //     }

  //     var Data = this.PostService(ParameterDyna, (result: any): void => {
  //       return Data;
  //     });
  //   }
  // }

  AlertSuccess(Message: string) {
    this.toaster.OpenDialog({ Text: Message, Type: DialogType.Success, Title: 'Success' });
  }

  AlertError(Message: string) {
    this.toaster.OpenDialog({ Text: Message, Type: DialogType.Error, Title: 'Error' });
  }

  AlertWaring(Message: string) {
    this.toaster.OpenDialog({ Text: Message, Type: DialogType.Warning, Title: 'Warning' });
  }

  SwalHide() {
    console.log(this.toaster);
  }

  Vulnerability(Data: any) {
    let MyObj = JSON.stringify(Data);
    let temp = this.ObjMLM;
    for (var i = 0; i < word.length; i++) {
      if (MyObj.toUpperCase().includes(word[i].toUpperCase())) {
        this.AlertWaring(temp.CORE_GEN_VulChar.split("~")[0] + word[i]);
        return false;
      }
      else {
        return true;
      }
    }
    return true;
  }

  // PlaceHolder
  PlaceHolder(Data: any) {
    if (Data != null && Data.length > 0) {
      var txt = Data.split('~');
      if (txt.length > 0) {
        return txt[0];
      }
    }
  }

  // Required as Mandatory
  Required(Data: any) {
    var RequiredLabel =
      this.ObjMLM[Data] == undefined
        ? Data
        : this.ObjMLM[Data].split("~");
    if (RequiredLabel.length == 2) {
      if (RequiredLabel[1] == "M") return true;
      else return false;
    }
    return false;
  }

  Crypto(EmpName: string) {
    var key = CryptoJS.enc.Utf8.parse('8080808080808080');
    var iv = CryptoJS.enc.Utf8.parse('8080808080808080');
    return CryptoJS.AES.encrypt(CryptoJS.enc.Utf8.parse(EmpName), key,
      {
        keySize: 128,
        iv: iv,
        mode: CryptoJS.mode.CBC,
        padding: CryptoJS.pad.Pkcs7
      }).toString();
  }


  GetMonth(Label: any) {
    return [
      { Id: 1, Name: Label.PACE_GLSA_MonJan }, { Id: 2, Name: Label.PACE_GLSA_MonFeb },
      { Id: 3, Name: Label.PACE_GLSA_MonMar }, { Id: 4, Name: Label.PACE_GLSA_MonApr },
      { Id: 5, Name: Label.PACE_GLSA_MonMay }, { Id: 6, Name: Label.PACE_GLSA_MonJun },
      { Id: 7, Name: Label.PACE_GLSA_MonJul }, { Id: 8, Name: Label.PACE_GLSA_MonAug },
      { Id: 9, Name: Label.PACE_GLSA_MonSep }, { Id: 10, Name: Label.PACE_GLSA_MonOct },
      { Id: 11, Name: Label.PACE_GLSA_MonNov }, { Id: 12, Name: Label.PACE_GLSA_MonDec },
    ];
  }

  GetYears() {
    var array = [];
    const year = (new Date()).getFullYear();
    for (let i = year; i <= year + 5; i++)
      array.push(i);
    return array;
  }

  GetFromtomonthlist(startdate: string, enddate: string) {
    //  debugger;
    var allMonthsInPeriod = [];
    var startDateString = startdate;
    var endDateString = enddate;
    var startDate = moment(startDateString, "YYYY-M-DD");
    var endDate = moment(endDateString, "YYYY-M-DD").endOf("month");
    while (startDate.isBefore(endDate)) {
      allMonthsInPeriod.push({
        "Date": startDate.format("YYYY-MM-DD"),
        "chatmonth": startDate.format("MMM"),
        "Year": startDate.format("YYYY")
      });
      startDate = startDate.add(1, "month");
    };
    return allMonthsInPeriod;
  }

  GetMonthname(date: string) {
    var startDateString = date;
    var startDate = moment(startDateString, "YYYY-M-DD");
    var date = startDate.format("MMM")
    return date;
  }

  // Modal PopUp
  ModalPopUpRating(IsModel: boolean) {
    const element = document.getElementById("mySidenav1");
    if (element) {
      element.style.width = IsModel ? "100%" : "0";
    }
  }

  ModalPopUpRating1(IsModel: boolean) {
    const element = document.getElementById("mySidenav2"); 
    if (element) {
      element.style.width = IsModel ? "100%" : "0";
    }
  }
  ModalPopUp(Modal: number, IsModel: boolean) {
    const element = document.getElementById("mySidenav" + Modal);
    if (element) {
      element.style.width = IsModel ? "100%" : "0";
    }
  }

  Hideandhow(Modal: number, IsModel: boolean) {
    const element = document.getElementById("EditCont" + Modal);
    if (element) {
      element.style.display = IsModel ? "block" : "none";
    }
  }

  // Random Number
  getRandomNumber() {
    var text = "";
    // var possible = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789";
    var possible = "ab0123456789cdefh0123456789ikl0123456789mnors0123456789tuvwz0123456789";

    for (var i = 0; i < 16; i++)
      text += possible.charAt(Math.floor(Math.random() * possible.length));

    return text;
  }

  getRandomNumberOnly() {
    let random: any;
    random = Math.floor(Math.random() * (999999 - 100000)) + 1900000000000000;
    return random;
  }

  Getbasetofileconverter(FileData: any[]) {
    if(FileData.length>0)
    {
      FileData.forEach((x: { FILECONTENT: string; FILETYPE: any; FILENAME: string; }) => {
        let byteCharacters = atob(x.FILECONTENT);

    let byteNumbers = new Array(byteCharacters.length);
    for (var i = 0; i < byteCharacters.length; i++) {
      byteNumbers[i] = byteCharacters.charCodeAt(i);
    }

    let byteArray = new Uint8Array(byteNumbers);

    let blob = new Blob([byteArray], { "type": x.FILETYPE });

    if ('msSaveBlob' in navigator) {
      let filename = x.FILENAME;
      (navigator as any).msSaveBlob(blob, filename);
    } else {
      let link = document.createElement("a");
      link.href = URL.createObjectURL(blob);
      link.setAttribute('visibility', 'hidden');
      link.download = x.FILENAME;
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
    }
        
      });
    }
    
  }

  // Key Press
  NumberKeyPress(event: any) {
    const pattern = /^\d{1,6}(\.\d{1,2})?$/;
    let inputChar = String.fromCharCode(event.charCode);
    if (event.keyCode != 8 && !pattern.test(inputChar)) {
      event.preventDefault();
    }
  }

  FormValid(Mandatory: string, condition?: boolean): ValidatorFn {
    condition = condition == undefined ? true : condition;
    if (condition) {
      if (Mandatory != "") {
        var field = Mandatory.split("~");
        if (field != null && field.length >= 2) {
          if (field[1] == "M") {
            return Validators.required;
          }
        }
      }
    }
    // Always return a ValidatorFn
    return (control: AbstractControl) => null;
  }
  // --------Admin Service--------

  getServicebyId(controller: string, param: any): Observable<any> {
    debugger;
    var URL: string = this.API_URL + controller;

    var Tokens: string = this.GenerateToken();
    var key = {
      Token: Tokens
    }
    var authentication = Object.assign(param, key)

    return this.http.post(URL, authentication)
  }
  errorHandler(error: HttpErrorResponse) {
    // return Observable.throw(error.message || 'sever error')
    return throwError(error.message || 'sever error')

  }

  getService(controller: string): Observable<any> {
    var URL: string = this.API_URL + controller;
    var Tokens: string = this.GenerateToken();
    var key = {
      Token: Tokens
    }
    return this.http.post(URL, key)

  }

  dynamicsectiondata(object: any) {
    this.dynamicsectiondetails.push(object);
    console.log("SERVICE HOLDONG  Dynamic DATA", this.dynamicsectiondetails)
  }
  dynamicsectiondatacclear() {
    this.dynamicsectiondetails = []
  }
  overalldata(object: any) {
    this.overdatadetails.push(object);
    console.log("SERVICE HOLDONG DATA", this.overdatadetails)
  }


  overalldataclear() {

    this.overdatadetails = [];
  }
  MailDataClear() {
    this.MailData = [];
  }


  getServicebyLEVEL(controller: string | number, param: any): Observable<any> {
    if (!this.CORE_API_URL) {
      throw new Error('CORE_API_URL is undefined');
    }

    const URL: string = this.CORE_API_URL + controller;
    const Tokens: string = this.GenerateToken();
    const key = {
      Token: Tokens
    }
    var authentication = Object.assign(param, key)

    return this.http.post(URL, authentication)
  }


  GetYear(date: string) {
    var startDateString = date;
    var startDate = moment(startDateString, "YYYY-M-DD");
    var date = startDate.format("YYYY")
    return date;
  }
  oldpostService(controller: string, webapi: any) {

    var Data: any = "";

    var URL: string = this.API_URL + controller;

    this.http.post(URL, webapi).subscribe((responsedata) => {


      this.validation = responsedata;

      if (this.validation.IsValid == true) {

        this.AlertSuccess(this.validation.ValidationMessages[0]);
        return this.result = true;
      }
      //  else if(this.validation.IsValid == false) {

      //   this.AlertWaring(this.validation.ValidationMessages[0]);
      //   return this.result= false
      //  }
      else {
        //  console.log("this.validation.ErrorMessage", this.validation.ValidationMessages[0]);
        this.AlertError(this.validation.ValidationMessages[0]);
        return this.result = false
      }

    },

      response => {

      },
      () => {
        console.log("err")
      });

  }



  PlaceHoldertext(Data: any) {
    var PlaceholderLabel =
      this.ObjMLM[Data] == undefined
        ? Data
        : this.ObjMLM[Data].split("~");
    if (PlaceholderLabel.length == 2) {
      PlaceholderLabel = PlaceholderLabel[0];
    }
    return PlaceholderLabel;
  }

  DisabledField(Data: any) {
    var DisabledLabel = this.ObjMLM[Data] == undefined ? Data : this.ObjMLM[Data].split("~");
    if (DisabledLabel.length == 2) {
      if (DisabledLabel[1] == "D") return true;
      else return false;
    }
    return false;
  }

  Hidden(Data: any) {
    var HiddenLabel =
      this.ObjMLM[Data] == undefined
        ? Data
        : this.ObjMLM[Data].split("~");
    if (HiddenLabel.length == 2) {
      if (HiddenLabel[1] == "H") return true;
      else return false;
    }
    return false;
  }

  ToolTip(Data: any) {
    var ToolTip = this.ObjMLM[Data] == undefined ? Data : this.ObjMLM[Data].split("~")[0];
    return ToolTip;
  }
  PushMLMObject(param_Object: any) {
    if (this.MLMObjectArray.length == 0) {
      let languageobj: intMLMObject = {
        LanguageCode: this.LanguageCode,
        MLMObject: param_Object
      }
      this.MLMObjectArray.push(languageobj);
    }
    else {
      let objindex: number = 0;
      let fval = this.MLMObjectArray.filter((obj, index) => {
        if (obj.LanguageCode == this.LanguageCode) {
          objindex = index;
          return true;
        }
        return false;
      });
      let languageobj: any;
      if (fval.length > 0) {
        languageobj = this.DeepCopy(fval[0].MLMObject);
      }
      Object.keys(param_Object).forEach((mlmKey: string) => {
        languageobj[mlmKey] = param_Object[mlmKey];
      });
      this.MLMObjectArray[objindex].MLMObject = languageobj;
    }
  }
  DeepCopy(obj: any): any {
    let clonedObject;

    if (obj === null || typeof obj !== 'object') {
      return obj;
    }
    if (obj instanceof Array) {
      clonedObject = [];
      for (let i = 0; i < obj.length; i++) {
        clonedObject[i] = this.DeepCopy(obj[i]);
      }
      return clonedObject;
    }
    if (obj instanceof Date) {
      clonedObject = new Date(obj.valueOf());
      return clonedObject;
    }
    if (obj instanceof RegExp) {
      clonedObject = RegExp(obj.source, obj.flags);
      return clonedObject;
    }
    if (obj instanceof Object) {
      clonedObject = new obj.constructor();
      for (const attr in obj) {
        if (obj.hasOwnProperty(attr)) {
          clonedObject[attr] = this.DeepCopy(obj[attr]);
        }
      }
      return clonedObject;
    }
  }
  GetApijson() {
    let Data = this.gets("assets/config/config.json");
    return Data;
  }
  gets(url: string) {
    return this.http.get(url).
      pipe(map((response: any) => <any>response)
        , catchError(error => {
          //this.spinner.hide();
          //this.AeSLoadingBar.Hide();
          window.alert("Internal System Error - Contact your administrator!");
          return throwError(error)
        }))
  }
}

