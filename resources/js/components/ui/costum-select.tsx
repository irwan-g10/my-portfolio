import { Label } from './label';
import { NativeSelect, NativeSelectOption } from './native-select';

export default function CostumSelect({
    title,
    label,
    options,
    onChange,
    value,
}) {
    // console.log(options[0]);
    return (
        <div className="space-y-2">
            <Label className="font-bold whitespace-nowrap">{title}</Label>
            <NativeSelect
                className="w-full"
                onChange={onChange}
                value={value}
            >
                <NativeSelectOption value="">
                    {label ? label : `Select ${title}`}
                </NativeSelectOption>
                {options.map((item) => (
                    <NativeSelectOption
                        value={item.value}
                        key={item.value}
                    >
                        {item.label}
                    </NativeSelectOption>
                ))}
            </NativeSelect>
        </div>
    );
}
