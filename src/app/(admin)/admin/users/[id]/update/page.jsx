"use client";

import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { toast } from "sonner";
import Axios from "axios";
import { useParams } from "next/navigation";
import { useEffect, useState } from "react";

import FormButton from "@/components/generals/forms/form-button";
import CardWrapper from "@/components/generals/wrappers/card-wrapper";
import { FormRegularInput } from "@/components/generals/forms/form-regular-input";
import { FormWrapper } from "@/components/generals/wrappers/form-wrapper";
import WrapperSpinner from "@/components/generals/loading/wrapper-spinner";

// Store
import { useLoadingStore } from "@/utils/stores/loading";

// Api
import { getDetailData } from "@/utils/api/products";

const formSchema = z.object({
    name: z
        .string()
        .min(2, { message: "name product must be longer than 2 characters" }),
    price: z.coerce.number().gte(1, "price must be 1 and above"),
    stock: z.coerce.number().gte(1, "stock must be 1 and above"),
    description: z.string().optional(),
});

export default function Page() {
    const { id } = useParams();
    const { setSpinnerStatus } = useLoadingStore();
    const [detailData, setDetailData] = useState(null);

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
        setSpinnerStatus({ value: true });
    }, []);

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
            } finally {
                setSpinnerStatus({ value: false });
            }
        };

        fetchData();
    }, [setSpinnerStatus]);

    const onHandleSubmit = async (data) => {
        console.log("Form submitted with data:", data);
        setSpinnerStatus({ value: true });

        try {
            let config = {
                url: `http://127.0.0.1:8000/api/products/${id}`,
                method: "PUT",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Bearer your-token-here", // Replace with actual token
                },
                data: JSON.stringify(data),
            };

            let sendData = await Axios(config);
            console.log(sendData);
            toast.success("Product created successfully", {
                description: "The product has been added to the database.",
            });
        } catch (error) {
            console.log(error);
            toast.error("Failed to create product", {
                description: "There was an issue while creating the product.",
            });
        } finally {
            setSpinnerStatus({ value: false });
        }
    };

    return (
        <section className="w-full px-1">
            <CardWrapper
                headerStatus={true}
                headerTitle="Create Product"
                headerSubTitle=""
                className={"relative"}
            >
                <WrapperSpinner>
                    <FormWrapper form={form} onSubmitFunction={onHandleSubmit}>
                        <div className="w-full mb-4">
                            <FormRegularInput
                                form={form}
                                classNameLabel={"pl-1"}
                                labelName={"Name"}
                                name="name"
                            />
                        </div>
                        <div className="w-full mb-4">
                            <FormRegularInput
                                form={form}
                                classNameLabel={"pl-1"}
                                labelName={"Price"}
                                name="price"
                                type="number"
                                decimal="0.01"
                            />
                        </div>
                        <div className="w-full mb-4">
                            <FormRegularInput
                                form={form}
                                classNameLabel={"pl-1"}
                                labelName={"Stock"}
                                name="stock"
                                type="number"
                            />
                        </div>
                        <div className="w-full mb-4">
                            <FormRegularInput
                                form={form}
                                classNameLabel={"pl-1"}
                                labelName={"Description"}
                                name="description"
                            />
                        </div>
                        <div className="w-full">
                            <FormButton
                                variant="default"
                                backUrl="/admin/products"
                            />
                        </div>
                    </FormWrapper>
                </WrapperSpinner>
            </CardWrapper>
        </section>
    );
}
