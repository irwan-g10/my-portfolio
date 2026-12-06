import TableFooter from '@/components/Common/Admin/TableFooter';
import TableHeader from '@/components/Common/Admin/TableHeader';
import CostumPagination from '@/components/costum-pagination';
import { Card, CardContent } from '@/components/ui/card';
import { useState } from 'react';
import CategorySkillTableContent from './CategorySkillTableContent';

export default function CategorySkillContent({ category }) {
    // const [category, setCategory] = useState([]);
    const [isLoading, setIsLoading] = useState(false);
    const [searching, setSearching] = useState('');
    const [sorting, setSorting] = useState('');
    const [pagination, setPagination] = useState('5');
    const [selectedCategory, setSelectedCategory] = useState([]);

    // async function fetchDataCategory() {
    //     setIsLoading(true);
    //     try {
    //         const response = await axios.get('/api/category-skills', {
    //             params: {
    //                 paginate: pagination,
    //                 search: searching,
    //                 sort: sorting,
    //             },
    //         });

    //         // setCategory(response.data.data);
    //         // console.log(response.data);
    //     } catch (error) {
    //         console.log('Error fetching data:', error);
    //     } finally {
    //         setIsLoading(false);
    //     }
    // }

    // useEffect(() => {
    //     fetchDataCategory();
    // }, [searching, sorting, pagination]);

    // console.log(category);
    return (
        <Card>
            <CardContent className="space-y-4">
                <TableHeader
                    setSearching={setSearching}
                    addUrl="/category-skills/create"
                    title={'Category'}
                />
                {isLoading ? (
                    <div className="py-10 text-center text-amber-500">
                        Memuat data kategori
                    </div>
                ) : (
                    <CategorySkillTableContent
                        categorySkills={category?.data || []}
                        selectedCategory={selectedCategory}
                        setSelectedCategory={setSelectedCategory}
                    />
                )}
                <TableFooter
                    setSorting={setSorting}
                    selectedData={selectedCategory}
                    setPagination={setPagination}
                />
                <CostumPagination data={category} />
            </CardContent>
        </Card>
    );
}
