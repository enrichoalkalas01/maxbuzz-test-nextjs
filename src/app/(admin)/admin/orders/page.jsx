import TableStatic from "@/components/generals/tables/table-static";
import CardWrapper from "@/components/generals/wrappers/card-wrapper";
import { columns } from "@/components/generals/tables/pages/orders/columns";
import { getListData } from "@/utils/api/orders";
import { cookies } from "next/headers";

const fetchData = async () => {
    const cookieStore = await cookies();
    const access_token = cookieStore.get("access_token");
    console.log(access_token);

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
                <CardWrapper className={"p-0"} classNameContent={"p-0"}>
                    <TableStatic
                        columns={columns}
                        data={data.data}
                        tableToolbarSearchName={"customer_name"}
                    />
                </CardWrapper>
            </section>
        </>
    );
}
