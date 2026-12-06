import {
    Pagination,
    PaginationContent,
    PaginationItem,
    PaginationLink,
    PaginationNext,
    PaginationPrevious,
} from './ui/pagination';

export default function CostumPagination({ data }) {
    // console.log(data);
    return (
        <div className="mt-4 flex items-center justify-between">
            <div className="flex items-center gap-1 text-sm">
                <div>Menampilkan</div>
                <div>
                    {data.from || 0} - {data.to || 0}
                </div>
                <div>dari {data.total} data</div>
            </div>

            <div className="flex items-center gap-1">
                <Pagination>
                    <PaginationContent>
                        <PaginationItem>
                            <PaginationPrevious href={data.prev_page_url} />
                        </PaginationItem>
                        {data.links.slice(1, -1).map((link, idx) => (
                            <PaginationItem key={idx}>
                                <PaginationLink isActive={link.active}>
                                    {link.page}
                                </PaginationLink>
                            </PaginationItem>
                        ))}

                        <PaginationItem></PaginationItem>
                        <PaginationItem>
                            <PaginationNext href={data.next_page_url} />
                        </PaginationItem>
                    </PaginationContent>
                </Pagination>
            </div>
        </div>
    );
}

// {data.links &&
//                     data.links.map((link, idx) => (
//                         <Link
//                             key={idx}
//                             href={link.url || '#'}
//                             className={`rounded-lg px-3 py-1 text-xs font-semibold transition-colors ${
//                                 link.active
//                                     ? 'bg-amber-500 text-slate-950'
//                                     : 'bg-slate-800 text-slate-300 hover:bg-slate-700'
//                             } ${!link.url ? 'cursor-not-allowed opacity-40' : ''}`}
//                             dangerouslySetInnerHTML={{
//                                 __html: link.label,
//                             }}
//                         >
//                             {/* {link.label} */}
//                         </Link>
//                         <div></div>
//                     ))}
