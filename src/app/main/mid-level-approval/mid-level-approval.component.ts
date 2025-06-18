import { ChangeDetectorRef, Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatAutocompleteTrigger, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatExpansionPanel } from '@angular/material/expansion';
import { Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { startWith, map } from 'rxjs/operators';
import { CommonService } from 'src/app/services/common.service';
import { GoalService } from 'src/app/services/goal.service';

interface ConfigData {
  API_URL: string;
  MASTERS_URL: string;
  ExitURL: string;
  MAXCORE_API_URL: string;
  MAX_AFD_URL: string;
  AI_NAVI_API_URL: string;
  ADRENALIN_BASE_APPURL: string;
}

@Component({
  selector: 'app-mid-level-approval',
  templateUrl: './mid-level-approval.component.html',
  styleUrls: ['./mid-level-approval.component.css']
})
export class MidLevelApprovalComponent implements OnInit {

 
  searchValue:string = '';
  selectedIndex:number = 0;
  inkBarLeft = 0;
  inkBarWidth = 0;
  expandedPanels: boolean[] = [];
  dropdownOptions = [
    { value: '2022-23', label: 'PMS 2022-23' },
    { value: '2021-22', label: 'PMS 2021-22' },
  ];
  selectedValue = this.dropdownOptions[0].value;
  tabs = [
    { label: 'Goals', count: 4, hide: false },
    { label: 'Competencies', count: 3, hide: false },
    { label: 'Dynamic Input', count: 3, hide: false },
    { label: 'Dynamic fields', count: 0, hide: false }
  ];
  dropdownFields = [
    { value: '1 - Poor', label: '1 - Poor' },
    { value: '2 - Needs Improvement', label: '2 - Needs Improvement' },
    { value: '3 - Meets Expectations', label: '3 - Meets Expectations' },
    { value: '4 - Exceeds Expectations', label: '4 - Exceeds Expectations' },
    { value: '5 - Outstanding', label: '5 - Outstanding' },
  ];

  @ViewChild('tabGroup', { static: false, read: ElementRef }) tabGroupRef!: ElementRef;
  @ViewChildren(MatExpansionPanel) panels!: QueryList<MatExpansionPanel>;

  employeeCtrl = new FormControl();
  employees = [
    { name: 'Chavi Jain', code: '2305668' },
    { name: 'Lalit Y Prajapati', code: '2305220' },
    { name: 'Ruchira Ghormare', code: '2305050' },
  ];
  filteredEmployees: Observable<any[]> = of([]);

  @ViewChild(MatAutocompleteTrigger) autocompleteTrigger!: MatAutocompleteTrigger;
  pageName: string = 'yearly-request';

  isAttach:boolean = true;

  moreMenuOptions = [
    { label: 'View', value: 'view' },
    { label: 'Edit', value: 'edit' },
    { label: 'Download', value: 'download' }
  ];

  columnsMidReview = [
    { key: 'goalName', label: 'Goal Name', type: 'text', width: '12rem' },
    { key: 'bscPerspective', label: 'BSC Perspective', type: 'text', width: '8.25rem' },
    { key: 'weightage', label: 'Weightage', type: 'text', width: '6rem' },
    { key: 'target', label: 'Target', type: 'text', width: '11.125rem' },
    { key: 'trackingStatus', label: 'Tracking Status', type: 'dropdownOrCheckbox', width: '9.25rem' },
    { key: 'achievement', label: 'Achievement', type: 'input', width: '20rem' },
    { key: 'attachment', label: 'Attachment', type: 'icon', width: '5rem' },
  ];

  columnsDynamicInputMonthly = {
    dynamicInput: true,
    gridLayout: '1',
    accordion:[
      {
        heading: 'Overall Employee Comments',
        fields: [
          {
            type: 'input',
            label: 'Key Achievements',
            value: '',
            required: false,
          },
          {
            type: 'input',
            label: 'Challenges',
            value: '',
            required: false,
          },
          {
            type: 'input',
            label: 'Support Required',
            value: '',
            required: false,
          }
        ]
      },
      {
        heading: 'Overall Manager Comments',
        fields: [
          {
            type: 'dropdown',
            label: 'Overall Status *',
            value: '',
            required: true,
          },
          {
            type: 'input',
            label: 'Manager Comments *',
            value: '',
            required: true,
          },
          {
            type: 'dropdown',
            label: 'One on One Meeting Completed ?',
            value: '',
            required: false,
          }
        ]
      },
    ]
  }

  columnsDynamicFieldsApproval = [
    {
      type: 'dropdown',
      label: 'Comments',
      value: '',
    },
    {
      type: 'input',
      label: 'Comments',
      placeholder: 'Comments',
      value: '',
    }
  ]

  dataListMidReview1: any[] = [];

  private configData!: ConfigData;
  isgoalload: boolean = false;

  // Add missing API parameter properties
  FLOW_ID: any = null;
  Staff_Id: any = null;
  LevelNo: any = null;
  SeqNo: any = null;
  CalendarId: any = null;
  AdhocSeqNo: any = null;

  constructor(
    private router: Router, 
    private goalService: GoalService,
    private commonService: CommonService,
    private cdr: ChangeDetectorRef
  ) {
     this.pageName = this.router.url.split('/')[1];
     console.log(this.pageName,'page name');
     if(this.pageName === 'monthly-request' || this.pageName === 'monthly-approval') {
      this.tabs[1].hide = true;
     }
  }

  ngOnInit(): void {
    this.filteredEmployees = this.employeeCtrl.valueChanges.pipe(
      startWith(''),
      map((value: string) => this._filterEmployees(value))
    );
    this.loadConfigAndGetApproval();
  }

  ngAfterViewInit() {
    this.cdr.detectChanges();
    this.updateInkBar();
    setTimeout(() => {
      this.panels.forEach(panel => panel.open());
    });
  }

  onTabChange(index: number) {
    this.selectedIndex = index;
    this.cdr.detectChanges();
    this.updateInkBar();
  }

  updateInkBar() {
    const tabHeader = this.tabGroupRef.nativeElement.querySelector('.mat-tab-header');
    const tabLabels = tabHeader.querySelectorAll('.mat-tab-label');
    if (tabLabels.length > 0 && tabLabels[this.selectedIndex]) {
      const activeTab = tabLabels[this.selectedIndex];
      this.inkBarLeft = activeTab.offsetLeft;
      this.inkBarWidth = activeTab.offsetWidth;
    }
  }

  loadConfigAndGetApproval() {
    this.commonService.GetApijson().subscribe(
      (config: ConfigData) => {
        console.log('Config loaded:', config);
        this.configData = config;
        if (config.API_URL) {
          this.commonService.API_URL = config.API_URL;
        }
        if (config.MAXCORE_API_URL) {
          this.commonService.CORE_API_URL = config.MAXCORE_API_URL;
        }
        this.getMonthlyApproval();
      },
      (error) => {
        console.error('Error loading config:', error);
      }
    );
  }

  getMonthlyApproval() {
    console.log('getMonthlyApproval called');
    this.isgoalload = false;
    this.dataListMidReview1 = [];
    const apiUrl = (this.configData?.API_URL || 'https://maxsandbox1.myadrenalin.com/') + 'PMS/PerformanceReview/GetGoalPendingReview';
    console.log('API_URL for call:', apiUrl);

    // Hardcoded API parameters for testing
    const token = "CeSE0lgXrB+lK2hP7HD41OwQMiTHgl/kQp8H1zXNUNmNwyN2o6zgNytbs6iP81Ah9r/4QDVnF+oX1fEylUAHw5becGhayJosAMHU1pOrlHL8g8mVrBknYmSOUsPn0w1X2oXOpB+2Ky6YH2Pevu1hhkJrNIrLhmcC+TwDAayLBrcEbKQ59q/rUUWIM+mgXf1r6W5jADoDpJt0ADexlV50oz0NgicM0t2x/7O8/3PfQpqPxjXLzBn0P0dfhLr6pz0Y2aJ8mWq95U+2bA2iXhMh88fULN1EPy0BwRNO0evcxmMB9cmdGmVdbRJtBmgRO7HQ9/2BTKp6hmkgMOdXd3XZEt+3cZ2DG/u34ExKL5Fma3cP937GO+obqHgByMDT++TjnzmYfUjutR661fkPow75AS5LYuWVKQSjndzN1C/jNczG0EtSb7f+36DYWVkTC5rGUHhr2pDHWEe/RP9fdi7+ZC/YnrXkBakoDT8N9Th3ojtLeJNop9mNzA0kFQGDB96YzWFQPcnln1JjfM28KjNLEICveWQECmRd639gRtUHdJM/8bfnp0rBZPNTzql9GLiPOV3D3MG0nQhEuETEVEa75e6hk6jJF9xKEJQEqfeqLIGtKHxD2ju0NwjMPuHTmEEXYiLBdChEw1g83peFopRfCNGxTF13bhY1iqOaXuM3OEQ5hPVg1R+Rtv39CESQu3tak+sX46r14Pst3CWeWMi7gNzurfltiv37pqCqbWsnn2A=";
    const queueId = "0f625eed81314300";
    const empStaffId = "2305050";
    const levelNo = 2;
    const seqNo = 1;
    const calendarId = "778108854EB1469C";
    const adhocSeqNo = 0;
    // Set USER_TOKEN on commonService so PostService check passes
    this.commonService.USER_TOKEN = token;
    const ParameterDyna = {
      PostData: {
        Token: token,
        QueueId: queueId,
        EmpStaffId: empStaffId,
        LevelNo: levelNo,
        SeqNo: seqNo,
        CalendarId: calendarId,
        ADHOCSEQNO: adhocSeqNo
      },
      Url: apiUrl
    };
    this.commonService.PostService(ParameterDyna, (result: any): void => {
      console.log('PostService callback reached', result);
      if (result != null || result != undefined)
        this.isgoalload = true;
      if (result.Data != null && result.Data.length > 0) {
        if (result.Data[0] != null && result.Data[0].length > 0) {
          // Map API response to table format
          this.dataListMidReview1 = result.Data[0].map((item: any) => ({
            goalName: item.GOAL_STATEMENT || '',
            bscPerspective: item.SUCCESS_MEASURE || '',
            weightage: item.WEIGHTAGE != null ? item.WEIGHTAGE: '',
            target: item.UPWARD_DOWNWARDS || item.TARGET || '',
            trackingStatus: 'On Track', // No direct mapping in sample, leave blank or set as needed
            trackingField: 'checkbox', // No direct mapping in sample, leave blank or set as needed
            achievement: item.EMPLOYEE_COMMENT || '',
            attachment: {
              icon: 'assets/icons/attach_file.svg',
              attachIcon: 'assets/icons/file_04.svg',
              fileName: '', // You can map item.EMP_ATTACHMENT_ID if needed
            },
            accordionBody: {
              midReview: true,
              tabName: 'Goals',
              goalDescription: item.GOAL_STATEMENT || '',
              successMeasure: item.GSS_SUCC_MEASURES_DSC || '',
              successMeasureDetails: '-',
              startDate: item.GOAL_START_DATE ? item.GOAL_START_DATE.split('T')[0] : '',
              BSCPerspective: item.SUCCESS_MEASURE || '',
              target: item.TARGET || '',
              targetType: item.CMT_MEASURE_TYPE_NAME || '',
              isMilestone: false, // Set as needed
              milestoneData: {}, // Set as needed
              performanceFields: [] // Set as needed
            }
          }));
          // Dynamically update the Goals tab count
          this.tabs[0].count = this.dataListMidReview1.length;
          this.cdr.detectChanges();
        }
      }
    }, this);
  }

  formatCellValue(element: any, key: string): any {
    return element[key];
  }

  onFileSelected(event: { file: File, fileName: string, rowIndex: number, columnKey: string, columnIndex: number }) {
    console.log('Selected file:', event.file);
    console.log('File name:', event.fileName);
    console.log('Row index:', event.rowIndex);
    console.log('Column key:', event.columnKey);
    console.log('Column index:', event.columnIndex);
  }

  nextOnClick(event: MouseEvent): void {
    console.log('Next button clicked', event);
  }

  submitGoalOnClick(event: MouseEvent): void {
    console.log('Submit button clicked', event);
  }

  onMoreMenuSelected(event: any) {
    console.log('Selected menu option:', event);
  }

  togglePanel(panel: MatExpansionPanel, event: Event) {
    event.stopPropagation();
    panel.toggle();
  }

  radioChange(event: any) {
    console.log('Radio button changed:', event);
  }

  getFields(fields: any): any[] {
    return Array.isArray(fields) ? fields : [];
  }

  private _filterEmployees(value: string): any[] {
    const filterValue = value ? value.toLowerCase() : '';
    return this.employees.filter(emp =>
      emp.name.toLowerCase().includes(filterValue) ||
      emp.code.includes(filterValue)
    );
  }

  onSearchValueChange(value: string) {
    this.searchValue = value;
    this.employeeCtrl.setValue(value);
  }

  openAutocomplete() {
    setTimeout(() => {
      this.autocompleteTrigger.openPanel();
    });
  }

  onOptionSelected(event: MatAutocompleteSelectedEvent) {
    const selected = this.employees.find(emp => emp.code === event.option.value);
    if (selected) {
      this.employeeCtrl.setValue(`${selected.name} (${selected.code})`);
    }
  }
}

interface MidReviewData {
  goalName: string;
  bscPerspective: string;
  weightage: string | number;
  target: string | number;
  trackingStatus: string;
  trackingField: string;
  achievement: string;
  attachment: {
    icon: string;
    attachIcon: string;
    fileName: string;
  };
  accordionBody: {
    midReview: boolean;
    tabName: string;
    goalDescription: string;
    successMeasure: boolean;
    successMeasureDetails: string;
    startDate: string;
    BSCPerspective: string;
    target: string | number;
    targetType: string;
    isMilestone: boolean;
    milestoneData: {
      M1description: string;
      M1Date: string;
      M1CompletedDate: string;
      M1Status: string;
      M1Radio: boolean;
      M1Feedback: string;
      M2description: string;
      M2Date: string;
      M2CompletedDate: string;
      M2Status: string;
      M2Radio: boolean;
      M2Feedback: string;
      M3description: string;
      M3Date: string;
      M3CompletedDate: string;
      M3Status: string;
      M3Radio: boolean;
      M3Feedback: string;
    };
    performanceFields: {
      key: string;
      placeholder: string;
      type?: string;
    }[];
  };

}
