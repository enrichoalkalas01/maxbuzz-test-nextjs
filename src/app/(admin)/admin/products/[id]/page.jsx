"use client";

// Library
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import Axios from "axios";
import { useParams } from "next/navigation";
import { useEffect } from "react";

// Components
import FormButton from "@/components/generals/forms/form-button";
import CardWrapper from "@/components/generals/wrappers/card-wrapper";
import WrapperSpinner from "@/components/generals/loading/wrapper-spinner";
import { FormRegularInput } from "@/components/generals/forms/form-regular-input";
import { FormWrapper } from "@/components/generals/wrappers/form-wrapper";
import { Button } from "@/components/shadcn/ui/button";

// Store
import { useLoadingStore } from "@/utils/stores/loading";
import { useDialogStore } from "@/utils/stores/modal";

// Api
import {
    getDetailData,
    deleteData as DeleteDataAPI,
} from "@/utils/api/products";

// Setup
const formSchema = z.object({
    name: z
        .string()
        .min(2, { message: "name product must be longer than 2 characters" }),
    price: z.coerce.number().gte(1, "price must be 1 and above"),
    stock: z.coerce.number().gte(1, "stock must be 1 and above"),
    description: z.string().optional(),
});

// Form
export default function Page() {
    const { id } = useParams();
    const { setSpinnerStatus } = useLoadingStore();
    const { setDialogStatus, setComponent } = useDialogStore();
    const isDisabled = true;

    const form = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            name: "",
            price: 0,
            stock: 0,
            description: "",
        },
    });

    useEffect(() => {
        const fetchData = async () => {
            setSpinnerStatus({ value: true });
            try {
                const getData = await getDetailData({ id: id });
                form.reset({
                    name: getData.name,
                    price: getData.price,
                    stock: getData.stock,
                    description: getData.description,
                });
            } catch (error) {
                console.log(error);
                window.location.href = "/admin/products";
            } finally {
                setSpinnerStatus({ value: false });
            }
        };

        fetchData();
    }, [setSpinnerStatus]);

    const onHandleDelete = async ({ id = null, data = null }) => {
        setDialogStatus({ value: true });
        const handleDeleteData = async () => {
            try {
                let deleteData = await DeleteDataAPI({ id: id });
                console.log(deleteData);
                setDialogStatus({ value: false });
                setTimeout(() => {
                    toast.success("Product deleted successfully!");
                    setTimeout(() => {
                        window.location.href = "/admin/products";
                    }, 500);
                }, 500);
            } catch (error) {
                console.log(error);
                toast.error("Failed to delete the product!");
            }
        };

        setComponent(
            <>
                <section className="w-full text-center">
                    <h1 className="text-xl">
                        Are you sure you want to delete data with id {id}?
                    </h1>
                    <div className="w-full pt-4 flex gap-4 justify-center">
                        <Button
                            variant="outline"
                            onClick={() => setDialogStatus({ value: false })}
                        >
                            Cancel
                        </Button>
                        <Button
                            variant="destructive"
                            onClick={handleDeleteData}
                        >
                            Delete
                        </Button>
                    </div>
                </section>
            </>
        );
    };

    return (
        <section className="w-full px-1">
            <CardWrapper
                headerStatus={true}
                headerTitle="Detail Product"
                headerSubTitle=""
                className={"relative"}
            >
                <WrapperSpinner>
                    <FormWrapper form={form}>
                        <div className="w-full mb-4">
                            <FormRegularInput
                                form={form}
                                disable={isDisabled}
                                classNameLabel={"pl-1"}
                                labelName={"Name"}
                                name="name"
                            />
                        </div>
                        <div className="w-full mb-4">
                            <FormRegularInput
                                form={form}
                                disable={isDisabled}
                                classNameLabel={"pl-1"}
                                labelName={"Price"}
                                name="price"
                                type="number"
                            />
                        </div>
                        <div className="w-full mb-4">
                            <FormRegularInput
                                form={form}
                                disable={isDisabled}
                                classNameLabel={"pl-1"}
                                labelName={"Stock"}
                                name="stock"
                                type="number"
                            />
                        </div>
                        <div className="w-full mb-4">
                            <FormRegularInput
                                form={form}
                                disable={isDisabled}
                                classNameLabel={"pl-1"}
                                labelName={"Description"}
                                name="description"
                            />
                        </div>
                        <div className="w-full flex gap-4">
                            <div className="w-full">
                                <Button
                                    variant="secondary"
                                    onClick={() => {
                                        window.location.href = `/admin/products`;
                                    }}
                                >
                                    Back
                                </Button>
                            </div>
                            <div className="w-full flex justify-end gap-4">
                                <Button
                                    variant="outline"
                                    onClick={() => onHandleDelete({ id: id })}
                                >
                                    Delete
                                </Button>
                                <Button
                                    onClick={() => {
                                        window.location.href = `/admin/products/${id}/update`;
                                    }}
                                >
                                    Update
                                </Button>
                            </div>
                        </div>
                    </FormWrapper>
                </WrapperSpinner>
            </CardWrapper>
        </section>
    );
}
