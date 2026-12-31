import { Component, Input, OnChanges, OnInit, ViewChild } from '@angular/core';
import { SizeToReferenceOptions, WindowComponent, WindowOptions } from '../../../../projects/ngx-window/src/public-api';

@Component({
    selector: 'ngx-test-drop-down',
    templateUrl: './drop-down.component.html',
    styleUrls: ['./drop-down.component.scss'],
    standalone: false
})
export class DropDownComponent implements OnInit, OnChanges {
    @Input() title: string = '';
    /** Sizes the drop down according to the button, e.g. `{ width: true }` to match its width. */
    @Input() sizeToReference?: SizeToReferenceOptions;

    @ViewChild('dropDownWindow') dropDownWindow!: WindowComponent;

    windowVisible: boolean = false;
    windowOptions: WindowOptions = { alignment: { reference: { vertical: 'bottom' } } };

    onClick() {
        this.dropDownWindow.toggle();
    }

    onVisibleChange(visible: boolean) {
        this.windowVisible = visible;
    }

    ngOnInit() {
        this.applySizeToReference();
    }

    ngOnChanges() {
        this.applySizeToReference();
    }

    private applySizeToReference() {
        this.windowOptions = { ...this.windowOptions, sizeToReference: this.sizeToReference };
    }
}
