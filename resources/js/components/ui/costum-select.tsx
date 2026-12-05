import { Label } from './label';
import { NativeSelect, NativeSelectOption } from './native-select';

export default function CostumSelect({ label }) {
    return (
        <div className="space-y-4">
            <Label className="font-bold whitespace-nowrap">{label}</Label>
            <NativeSelect className="w-full">
                <NativeSelectOption value="">
                    Select a {label}
                </NativeSelectOption>
                <NativeSelectOption value="apple">Apple</NativeSelectOption>
                <NativeSelectOption value="banana">Banana</NativeSelectOption>
                <NativeSelectOption value="blueberry">
                    Blueberry
                </NativeSelectOption>
                <NativeSelectOption value="pineapple">
                    Pineapple
                </NativeSelectOption>
            </NativeSelect>
        </div>
    );
}
