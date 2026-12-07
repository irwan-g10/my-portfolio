import { ReactNode } from 'react';
import { InputGroup, InputGroupAddon, InputGroupInput } from './input-group';
import { Label } from './label';

interface CustomInputProps {
    label?: string;
    placeholder?: string;
    value?: string;
    name?: string;
    icon?: ReactNode;
    inline?: boolean;
}

export default function CustomInput({
    label,
    placeholder,
    value,
    name,
    icon,
    inline = false,
    onChange,
}: CustomInputProps) {
    return (
        <div className={`flex gap-2 ${!inline && 'flex-col'}`}>
            <Label
                htmlFor={name}
                className="font-bold whitespace-nowrap"
            >
                {label}
            </Label>
            <InputGroup>
                <InputGroupInput
                    placeholder={`Please input ${label}s`}
                    id={name}
                    value={value}
                    onChange={onChange}
                />
                <InputGroupAddon>{icon}</InputGroupAddon>
            </InputGroup>
            {/* <Input
                id={name}
                name={name}
                placeholder={placeholder}
                value={value}
            /> */}
        </div>
    );
}
