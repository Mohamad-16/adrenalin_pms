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

  dataListMidReview1 = [
    {
      goalName: 'Business Continuity Resilience',
      bscPerspective: 'Financial',
      weightage: '25%',
      target: 'Upward 800 [AMOUNT] [LAKHS] [Upward Goal]',
      trackingStatus: 'On Track',
      trackingField:'checkbox',
      achievement: 'Comments',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        midReview: true,
        tabName: 'Goals',
        goalDescription: 'Achieve Adult Nutrition Topline - 8 Cr; ...',
        successMeasure: '100% 97.1% ...',
        successMeasureDetails: '-',
        startDate: '01-Jan-2024',
        BSCPerspective: 'Financial',
        target: 'Upward 800 [AMOUNT] [LAKS]',
        targetType: 'Qualitative',
        isMilestone: true,
        milestoneData: {
          M1description: 'Communication Closure',
          M1Date: '01-Jan-2024',
          M1CompletedDate: '01-Dec-2024',
          M1Status: 'Completed',
          M1Radio: false,
          M1Feedback: '',
          M2description: 'Packaging Closure',
          M2Date: '01-Jan-2024',
          M2CompletedDate: '01-Dec-2024',
          M2Status: 'Completed',
          M2Radio: false,
          M2Feedback: '',
          M3description: 'Product Launch',
          M3Date: '01-Jan-2024',
          M3CompletedDate: '01-Dec-2024',
          M3Status: 'Completed',
          M3Radio: false,
          M3Feedback: ''
        }
      }
    },
    {
      goalName: 'Brand Health Performance',
      bscPerspective: 'Financial',
      weightage: '20%',
      target: 'Upward 800 [AMOUNT] [LAKHS] [Upward Goal]',
      trackingStatus: 'On Track',
      trackingField:'checkbox',
      achievement: 'Comments',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        midReview: true,
        tabName: 'Goals',
        goalDescription: 'Achieve Adult Nutrition Topline - 8 Cr; ...',
        successMeasure: '100% 97.1% ...',
        successMeasureDetails: '-',
        startDate: '01-Jan-2024',
        BSCPerspective: 'Financial',
        target: 'Upward 800 [AMOUNT] [LAKS]',
        targetType: 'Qualitative',
        isMilestone: true,
        milestoneData: {
          M1description: 'Communication Closure',
          M1Date: '01-Jan-2024',
          M1CompletedDate: '01-Dec-2024',
          M1Status: 'Completed',
          M1Radio: false,
          M1Feedback: '',
          M2description: 'Packaging Closure',
          M2Date: '01-Jan-2024',
          M2CompletedDate: '01-Dec-2024',
          M2Status: 'Completed',
          M2Radio: false,
          M2Feedback: '',
          M3description: 'Product Launch',
          M3Date: '01-Jan-2024',
          M3CompletedDate: '01-Dec-2024',
          M3Status: 'Completed',
          M3Radio: false,
          M3Feedback: ''
        }
      }
    },
    {
      goalName: 'Consumer Centric Innovation',
      bscPerspective: 'Financial',
      weightage: '30%',
      target: 'Upward 800 [AMOUNT] [LAKHS] [Upward Goal]',
      trackingStatus: 'On Track',
      trackingField:'checkbox',
      achievement: 'Comments',
      attachment: {
        icon: 'assets/icons/attach_file.svg',
        attachIcon: 'assets/icons/file_04.svg',
        fileName: '',
      },
      accordionBody: {
        midReview: true,
        tabName: 'Goals',
        goalDescription: 'Achieve Adult Nutrition Topline - 8 Cr; ...',
        successMeasure: '100% 97.1% ...',
        successMeasureDetails: '-',
        startDate: '01-Jan-2024',
        BSCPerspective: 'Financial',
        target: 'Upward 800 [AMOUNT] [LAKS]',
        targetType: 'Qualitative',
        isMilestone: true,
        milestoneData: {
          M1description: 'Communication Closure',
          M1Date: '01-Jan-2024',
          M1CompletedDate: '01-Dec-2024',
          M1Status: 'Completed',
          M1Radio: false,
          M1Feedback: '',
          M2description: 'Packaging Closure',
          M2Date: '01-Jan-2024',
          M2CompletedDate: '01-Dec-2024',
          M2Status: 'Completed',
          M2Radio: false,
          M2Feedback: '',
          M3description: 'Product Launch',
          M3Date: '01-Jan-2024',
          M3CompletedDate: '01-Dec-2024',
          M3Status: 'Completed',
          M3Radio: false,
          M3Feedback: ''
        }
      }
    }
  ];

  private configData!: ConfigData;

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
      this.getMonthlyApproval();
      this.loadConfig();
  }

  ngOnInit(): void {
    this.filteredEmployees = this.employeeCtrl.valueChanges.pipe(
      startWith(''),
      map((value: string) => this._filterEmployees(value))
    );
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

  loadConfig() {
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
      },
      (error) => {
        console.error('Error loading config:', error);
      }
    );
  }

  getMonthlyApproval() {
    this.commonService.GetApijson().subscribe(
      (config: any) => {
        const calendarId = '6F83D4F2512E4CED';
        const perfReviewSetupId = '20AD89896B484061';
        const token = 'sH0rAfUMDH7dKR4P/ToedBczlEbHITw9yAsfdWjbiYJ9Re9dxqAjOweJu26wgxSvTKo/DDQ2RRowx1E+d9TyUI61X9T9h2LEOkY8W23EliP5T2EN/WoGxFfXEk1TjbXEbBbb4c/IjOYGUrd4OOaI9ervIcxGA6jL3PeG8Qaczu0UpXjQslANaCMgt4JzSQ73j95wTmHijH8mM/JdUxX0kg28mvONqdNDkkESf3cLSniwasDV/CijmsawJkfqVUjgA8x/Eo1hv/4xfBRLhVMI5gOg4/OVLcO+FdwFA5wuzqmu6c8yGI2g6vFU5TowAph8zicLlJvvstCpbf54QeK8BJL8zaCPY3bKj071lhejhPOS5M9Odvu00niLiqoPFYAV4iU+EXiGnWkskDxD/zp9FePfYXX8ymbsX646o4/I3WP692QicMMfnzwkNTI8j1TxVYFw7Z751KGMNuUKlWmBWpqu4pHO20J3kAeQcpyzpr/KMSFl0IAE+E9hstN90AxTh0Bs9oQOR3HcBATQco2HtvY/i/cDibXNB/9BmV59zMZ2f/0/fxuJoHya9iXtb3pD';

        this.goalService.getGoalReview(token, calendarId, perfReviewSetupId).subscribe(
          (res: any) => {
            console.log(res.Data[0][0], 'res');
          },
          (err:any) => {
            console.error('API error:', err);
          }
        );
      },
      (error) => {
        console.error('Error loading config:', error);
      }
    );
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
