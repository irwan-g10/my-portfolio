import { ReactNode } from 'react';
import { InputGroup, InputGroupAddon, InputGroupInput } from './input-group';
import { Label } from './label';
import { Textarea } from './textarea';

interface CustomInputProps {
    label?: string;
    placeholder?: string;
    value?: string;
    name?: string;
    type?: string;
    row?: number;
    icon?: ReactNode;
    inline?: boolean;
    onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
}

export default function CustomInput({
    label,
    placeholder,
    value,
    name,
    icon,
    inline = false,
    row = 4,
    type = 'text',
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
            {type === 'text' || type === 'date' ? (
                <InputGroup>
                    <InputGroupInput
                        placeholder={`Please input ${label}s`}
                        id={name}
                        value={value}
                        type={type}
                        onChange={onChange}
                    />
                    <InputGroupAddon>{icon}</InputGroupAddon>
                </InputGroup>
            ) : (
                <Textarea
                    placeholder={`Please input ${label}s`}
                    id={name}
                    value={value}
                    rows={row}
                    onChange={onChange}
                />
            )}
            {/* <Input
                id={name}
                name={name}
                placeholder={placeholder}
                value={value}
            /> */}
        </div>
    );
}
