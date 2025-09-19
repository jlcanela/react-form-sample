// TagsInputWidget.tsx
import { MultiSelect } from '@mantine/core';
import type { WidgetProps } from '@rjsf/utils';

export const TagsInputWidget = (props: WidgetProps) => {
    const {
        // id,
        required,
        disabled,
        readonly,
        onChange,
        schema,
        label,
        placeholder,
        value = [] } = props;

        // "as any[]" below ensures correct mapping (enumOptions isn't always typed in 3rd-party libs)
        const data = (schema as any).items.enum;
        console.log("data:", data);

    return (
        <MultiSelect
            data={data}
            label={label}
            placeholder={placeholder}
            value={value}
            onChange={onChange}
            disabled={disabled}
            readOnly={readonly}
            required={required}
        />

    );
}
