import { Input } from './Input';
import { Label } from './label';

interface CustomInputProps {
    label?: string;
    placeholder?: string;
    value?: string;
    name?: string;
    inline?: boolean;
}

export default function CustomInput({
    label,
    placeholder,
    value,
    name,
    inline = false,
}: CustomInputProps) {
    return (
        <div className={`flex gap-2 ${!inline && 'flex-col'}`}>
            <Label
                htmlFor={name}
                className="font-bold whitespace-nowrap"
            >
                {label}
            </Label>
            <Input
                id={name}
                name={name}
                placeholder={placeholder}
                value={value}
            />
        </div>
    );
}
