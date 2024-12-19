import TableStatic from "@/components/generals/tables/table-static";
import { columns } from "@/components/generals/tables/pages/products/columns";
import { getListData } from "@/utils/api/products";

const fetchData = async () => {
    try {
        let data = await getListData({ page: 1, size: 5 });
        return data;
    } catch (error) {
        return [];
    }
};

export default async function Page() {
    let data = await fetchData();

    return (
        <>
            <section>
                <TableStatic columns={columns} data={data.data} />
            </section>
        </>
    );
}
