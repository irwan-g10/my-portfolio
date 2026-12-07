import { Label } from './label';
import { NativeSelect, NativeSelectOption } from './native-select';

export default function CostumSelect({ label, options, onChange }) {
    // console.log(options[0]);
    return (
        <div className="space-y-2">
            <Label className="font-bold whitespace-nowrap">{label}</Label>
            <NativeSelect
                className="w-full"
                onChange={onChange}
            >
                <NativeSelectOption value="">Select {label}</NativeSelectOption>
                {options.map((item) => (
                    <NativeSelectOption
                        value={item.value}
                        key={item.value}
                    >
                        {item.name}
                    </NativeSelectOption>
                ))}
            </NativeSelect>
        </div>
    );
}
