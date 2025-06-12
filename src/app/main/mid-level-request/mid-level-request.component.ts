import { ChangeDetectorRef, Component, ElementRef, OnInit, QueryList, ViewChild, ViewChildren } from '@angular/core';
import { FormControl } from '@angular/forms';
import { MatAutocompleteTrigger, MatAutocompleteSelectedEvent } from '@angular/material/autocomplete';
import { MatExpansionPanel } from '@angular/material/expansion';
import { ActivatedRoute, Router } from '@angular/router';
import { Observable, of } from 'rxjs';
import { startWith, map } from 'rxjs/operators';
import { CommonService } from 'src/app/services/common.service';
import { GoalService } from 'src/app/services/goal.service';
import { DynamicBuilderService } from './dynamic-builder.service';

@Component({
  selector: 'app-mid-level-request',
  templateUrl: './mid-level-request.component.html',
  styleUrls: ['./mid-level-request.component.css']
})
export class MidLevelRequestComponent implements OnInit {  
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
    { key: 'target', label: 'Target', type: 'text', width: '10rem' },
    { key: 'trackingStatus', label: 'Tracking Status', type: 'dropdownOrCheckbox', width: '10.25rem' },
    { key: 'achievement', label: 'Achievement', type: 'input', width: '19rem' },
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

  dataListMidReview: MidReviewData[] = [];

  constructor(
    private goalService: GoalService,
    private cdr: ChangeDetectorRef,
    private dynService: DynamicBuilderService, public route: Router, private router: ActivatedRoute, public Service: CommonService

  ) {
     this.tabs[1].hide = true;
     this.getMonthlyRequest();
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

  getMonthlyRequest() {
    const calendarId = '778108854EB1469C';
    const perfReviewSetupId = 'DD72FD8D275C40FD';
    const token = "CeSE0lgXrB+lK2hP7HD41OwQMiTHgl/kQp8H1zXNUNmNwyN2o6zgNytbs6iP81Ah9r/4QDVnF+oX1fEylUAHw2XEikx8yvTBNQfYn0HAgQpzxqEhdUPoWuet2mkldHDEbDMDTV1hpnnPKtoL4D19vlSziSKp6i201lzi3L6X9AIwwnBNykVK6SseAL9E2uTxbwdCepG+l+eikXsSVNH3hfmLXHAECcP/iHHMcLKzRdOaF5RpqnuBDp3RbxXQMg9RvTQBd++abdfV7ys2n5TkYxqqyNO13fLSYH2lDHb/HFs8jQ4Si3oGA5o+GCkSSqfBRijFpVec2DiK43d8Qn/uMyi69BxEXuLupWkjNYqkPDqLDwime3AYUWBy0F57EVtl8LbDUlQ/02T/0h1001xYiVZUyk8uD1CeYdlJvY07ySMZcaIwdpE0w6L3E/BK8ZWX+CXPwMw3WU/Y0EDiLhFtFY+Ni+zWDxamvA0ws5ziWGPfCih7k3IllgmCKjij0sqYamg8KFjUqctLZXnv2IZaPhq7dzJMyRzNpe4hx/UHfVzsDiOGCNmHe3Qf8RDIpu3OCfqBc6Hk2PDFY2hKwegVZi19r4IkQjLEcsV9jnUz4ko5JQke6bOdyFvce/MAxB3s+MvEebca1Nd2aKKOLsmyX1PU34Z9S0bJs/r9gcjJt3o4wCdVZke+gwZ+D5q2r7xS";

    this.goalService.getGoalReview(token, calendarId, perfReviewSetupId).subscribe(
      (res: any) => {
        if (!res || !res.Data) {
          console.error('Invalid response format: Response or Data is undefined');
          this.dataListMidReview = [];
          return;
        }

        const response = Array.isArray(res.Data) ? res.Data[0] : res.Data;
        
        if (!response || !Array.isArray(response)) {
          console.error('Invalid response format: Response is not an array');
          this.dataListMidReview = [];
          return;
        }

        this.dataListMidReview = response.map((item: any): MidReviewData | null => {
          if (!item) return null;

          const executionSteps = Array.isArray(item.EXECUTION_STEPS_DET) ? item.EXECUTION_STEPS_DET : [];
          
          return {
            goalName: item.GOAL_STATEMENT || '-',
            bscPerspective: item.SUCCESS_MEASURE || '-',
            weightage: item.WEIGHTAGE || '-',
            target: item.TARGET || '-',
            isTarget: item.GSS_SUCC_IS_MEASURES || false,
            trackingStatus: 'Completed',
            trackingField: 'dropdown',
            achievement: '',
            attachment: {
              icon: 'assets/icons/attach_file.svg',
              attachIcon: 'assets/icons/file_04.svg',
              fileName: item.EMP_ATTACHMENT_ID ? String(item.EMP_ATTACHMENT_ID).trim() : '',
            },
            accordionBody: {
              midReview: true,
              tabName: 'Goals',
              goalDescription: item.GS_GOAL_SHORT_TITLE || '-',
              successMeasure: item.GSS_SUCC_MEASURES_DSC || '-',
              successMeasureDetails: item.SUCCESS_MEASURE_NAME || '-',
              startDate: item.GOAL_START_DATE || '-',
              BSCPerspective: item.SUCCESS_MEASURE || '-',
              target: item.TARGET || '-',
              targetType: item.SUCC_TYPE_NAME || '-',
              isMilestone: executionSteps.length > 0,
              milestoneData: {
                M1description: executionSteps[0]?.MILES_DESCRIPTION || '-',
                M1Date: executionSteps[0]?.MILES_MEASURES || '-',
                M1CompletedDate: executionSteps[0]?.MILES_COMPLETION_DATE || '-',
                M1Status: executionSteps[0]?.COMMENTS_DET[0]?.IS_COMPLETED ? 'Completed' : 'In Progress',
                M1Radio: Boolean(executionSteps[0]?.COMMENTS_DET[0]?.IS_COMPLETED) || false,
                M1Feedback: executionSteps[0]?.COMMENTS_DET[0]?.EMPLOYEE_COMMENT || '',
                M2description: executionSteps[1]?.MILES_DESCRIPTION || '-',
                M2Date: executionSteps[1]?.MILES_MEASURES || '-',
                M2CompletedDate: executionSteps[1]?.MILES_COMPLETION_DATE || '-',
                M2Status: executionSteps[1]?.COMMENTS_DET[0]?.IS_COMPLETED ? 'Completed' : 'In Progress',
                M2Radio: Boolean(executionSteps[1]?.COMMENTS_DET[0]?.IS_COMPLETED) || false,
                M2Feedback: executionSteps[1]?.COMMENTS_DET[0]?.EMPLOYEE_COMMENT || '',
                M3description: executionSteps[2]?.MILES_DESCRIPTION || '-',
                M3Date: executionSteps[2]?.MILES_MEASURES || '-',
                M3CompletedDate: executionSteps[2]?.MILES_COMPLETION_DATE || '-',
                M3Status: executionSteps[2]?.COMMENTS_DET[0]?.IS_COMPLETED ? 'Completed' : 'In Progress',
                M3Radio: Boolean(executionSteps[2]?.COMMENTS_DET[0]?.IS_COMPLETED) || false,
                M3Feedback: executionSteps[2]?.COMMENTS_DET[0]?.EMPLOYEE_COMMENT || ''
              },
            }
          };
        }).filter((item): item is MidReviewData => item !== null);

        console.log('Mapped data:', this.dataListMidReview);
      },
      (err: any) => {
        console.error('API error:', err);
        this.dataListMidReview = [];
      }
    );
  }

  onInputValueChange(event: { value: any, rowIndex: number, columnKey: string, columnIndex: number }) {
    console.log('Input value changed:', event);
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
  isTarget: boolean;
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
    successMeasure: string;
    successMeasureDetails: string;
    startDate: string;
    BSCPerspective: string;
    target: string | number;
    targetType: string;
    isMilestone: boolean;
    milestoneData: {
      M1description?: string;
      M1Date?: string;
      M1CompletedDate?: string;
      M1Status?: string;
      M1Radio?: boolean;
      M1Feedback?: string;
      M2description?: string;
      M2Date?: string;
      M2CompletedDate?: string;
      M2Status?: string;
      M2Radio?: boolean;
      M2Feedback?: string;
      M3description?: string;
      M3Date?: string;
      M3CompletedDate?: string;
      M3Status?: string;
      M3Radio?: boolean;
      M3Feedback?: string;
    }
  };


}
