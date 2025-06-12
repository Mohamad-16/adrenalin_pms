export class DynamicModle<T> {
    value: T;
    key!: string;
    labelText: string;
    required: boolean;
    order: number;
    TYPE: string;
    ControlId: number;
    width!: string;
    DefaultValue!: string;
    fieldType!: number;
    Mandatory!: string;
    strMLMKey!: string;
    nature!: number;
    ValueField!: string;

    fieldsize!: number;

    constructor(options: {
        value?: T,
        key?: string,
        labelText?: string,
        required?: boolean,
        order?: number,
        ControlId?: number,
        ValueField?: string,
        width?: number,
        DefaultValue?: string;
        fieldType?: number,
        Mandatory?: string,
        strMLMKey?: string,
        nature?: number,
        TYPE?: string,
    } = {}) {
        this.value = options.value || ({} as T);
        this.ControlId = options.ControlId || 0;
        this.ValueField = options.ValueField || '';
        this.labelText = options.labelText || '';
        this.required = !!options.required;
        this.order = options.order === undefined ? 1 : options.order;
        this.TYPE = options.TYPE || '';
    }
}
