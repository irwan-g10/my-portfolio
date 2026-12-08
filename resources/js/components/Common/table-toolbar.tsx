import { Button } from '@/components/ui/button';
import {
    InputGroup,
    InputGroupAddon,
    InputGroupInput,
} from '@/components/ui/input-group';
import { Link } from '@inertiajs/react';
import { LayoutGrid, SearchIcon, Table } from 'lucide-react';

export default function TableToolbar({ title, addUrl, onClick, setSearching }) {
    return (
        <div className="grid w-full grid-cols-5 items-center gap-2">
            <div className="col-span-2 grid grid-cols-2 gap-2">
                <Button className="px-5">
                    <Table />
                    <p>Table</p>
                </Button>
                <Button
                    className="px-5"
                    variant="outline"
                >
                    <LayoutGrid />
                    <p>Grid</p>
                </Button>
            </div>
            <div className="col-span-2">
                <InputGroup>
                    <InputGroupInput placeholder="Search..." />
                    <InputGroupAddon>
                        <SearchIcon />
                    </InputGroupAddon>
                </InputGroup>
            </div>
            <div className="col-span-1">
                <Button className="w-full px-5 font-bold">
                    <Link href={addUrl}>{`New ${title}`}</Link>
                </Button>
            </div>
        </div>
    );
}
