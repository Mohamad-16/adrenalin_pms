import { Component, Input, OnInit, OnChanges, SimpleChanges, EventEmitter, Output } from '@angular/core';
import { ThemePalette } from '@angular/material/core';
import { animate, state, style, transition, trigger } from '@angular/animations';
 
interface Goal {
  name: string;
  content: string;
}

const goals: Goal[] = [
  {
    name: 'Documentation',
    content: 'Documentation content here'
  },
  {
    name: 'System tracking and management',
    content: 'System tracking content'
  }
]; 

@Component({
  selector: 'app-aestable',
  templateUrl: './aestable.component.html',
  styleUrls: ['./aestable.component.css'],
  animations: [
    trigger('detailExpand', [
      state('collapsed', style({height: '0px', minHeight: '0'})),
      state('expanded', style({height: '*'})),
      transition('expanded <=> collapsed', animate('225ms cubic-bezier(0.4, 0.0, 0.2, 1)')),
    ]),
  ],
})
export class AestableComponent implements OnInit, OnChanges {
  @Input() columnsConfig: any[] = [];
  @Input() dataList: any[] = [];
  @Input() allowedFormats: string[] = [];
  @Input() isAttach: boolean = false;
  @Output() fileSelected = new EventEmitter<{ file: File, fileName: string, rowIndex: number, columnKey: string, columnIndex: number }>();
  @Output() inputValueChange = new EventEmitter<{ value: any, rowIndex: number, columnKey: string, columnIndex: number }>();
  dataSource: any[] = [];
  goals = goals;

  // Dropdown data for goal rating
  goalRatingOptions = [
    { text: '1 - Need Improvement', value: '1' },
    { text: '2 - Need Attention', value: '2' },
    { text: '3 - Meets Expectations', value: '3' },
    { text: '4 - Exceeds Expectations', value: '4' },
    { text: '5 - Outstanding', value: '5' }
  ];

  // Tracking status options
  trackingStatusOptions = [
    { text: 'On Track', value: 'On Track' }
  ];

  trackingStatusList = [
    { text: 'On Track', value: 'On Track' },
    { text: 'Ahead', value: 'Ahead' },
    { text: 'Behind', value: 'Behind' },
    { text: 'Completed', value: 'Completed' },
    { text: 'On-Hold', value: 'On-Hold' },
  ]

  ngOnInit() {
    this.dataSource = this.dataList;
  }

  ngOnChanges(changes: SimpleChanges) {
    if (changes['dataList']) {
      this.dataSource = this.dataList;
    }
  }

  formatCellValue(element: any, key: string): any {
    if(key === 'weightage'){
      return element[key] + '%';
    }else if(key === 'target' && element.isTarget){
      return 'Upward ' + element[key] + ' [PERCENTAGE]';
    }else {
      return element[key];
    }
  }

  get displayedColumnKeys(): string[] {
    return this.columnsConfig?.map(col => col.key) || [];
  }

  getBadgeColor(status: string | null): ThemePalette {
    switch (status) {
      case 'a':
        return 'primary';
      case 'd':
        return 'accent';
      case 'r':
        return 'warn';
      case null:
        return undefined;
      default:
        return undefined;
    }
  }

  getApprovalStatusText(status: string | null): string { 
    switch (status) {
      case 'A':
        return 'Approved';
      case 'D':
        return 'Draft';
      case 'R':
        return 'Rejected';
      case ' ':
        return 'Draft';
      default:
        return '';
    }
  }

  

  getAvatarUrl(url: string): string {
    return url || 'assets/icons/info.svg';
  }

  // Get tracking status options
  getTrackingStatusOptions() {
    return this.trackingStatusOptions;
  }

  // Handle tracking status changes
  updateTrackingStatus(element: any, value: any) {
    element.trackingStatus = value;
  }

  // Handle dropdown changes for goal rating
  updateGoalRating(element: any, value: any) {
    element.goalRating = value;
  }

  updateInputValue(element: any, value: any, rowIndex: any) {
    console.log('updateInputValue', element, rowIndex);
    // Find the column key that matches the current value
    const columnKey = this.columnsConfig.find(col => element[col.key] === value)?.key || '';
    const columnIndex = this.columnsConfig.findIndex(col => col.key === columnKey);
    
    // Update the element's value
    if (columnKey) {
      element[columnKey] = value;
    }
    
    this.inputValueChange.emit({ value, rowIndex, columnKey, columnIndex });
  }

  // Get dropdown data based on column key
  getDropdownData(key: string): any[] {
    switch (key) {
      case 'goalRating':
      case 'evaluation':
      case 'overallRating':
      case 'trackingStatus':
        return this.goalRatingOptions;
      default:
        return [];
    }
  }

  // Handle attachment click
  openAttachment(attachment: any) {
    if (attachment && attachment.fileUrl) {
      window.open(attachment.fileUrl, '_blank');
    }
  }

  onIconClick(event: Event, element: any, columnKey: string, rowIndex: number, columnIndex: number) {
    console.log('onIconClick', event, element, columnKey, rowIndex, columnIndex);
    if (this.isAttach) {
      const fileInput = (event.currentTarget as HTMLElement).querySelector('input[type="file"]') as HTMLElement;
      if (fileInput) fileInput.click();
    }
  }

  onFileChange(event: any, element: any, columnKey: string, rowIndex: number, columnIndex: number) {
    const file: File = event.target.files[0];
    if (file) {
      this.fileSelected.emit({ file, fileName: file.name, rowIndex, columnKey, columnIndex });
    }
    event.target.value = '';
  }

  onPerformanceFieldChange(value: any, key: string) {
    // Find the correct element and update the value
    // (Assuming you have access to the current element context)
    // Example:
    // element.accordionBody.performanceData[key] = value;
  }
}
