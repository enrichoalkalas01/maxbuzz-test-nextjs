"use client";

import Link from "next/link";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import UniversalCookies from "universal-cookie";

import { cn } from "@/lib/utils";
import { buttonVariants } from "@/components/shadcn/ui/button";
import { FormWrapper } from "@/components/generals/wrappers/form-wrapper";
import { FormRegularInput } from "@/components/generals/forms/form-regular-input";
import { Button } from "@/components/shadcn/ui/button";
import { loginData } from "@/utils/api/authentication";
import { toast } from "sonner";

const cookies = new UniversalCookies(null, { path: "/" });

const formSchema = z.object({
    username: z
        .string()
        .min(2, { message: "name username must be longer than 2 characters" }),
    password: z
        .string()
        .min(2, { message: "name password must be longer than 2 characters" }),
});

export default function Page() {
    const forms = useForm({
        resolver: zodResolver(formSchema),
        defaultValues: {
            username: "",
            password: "",
        },
    });

    const handlerSubmitForm = async (data) => {
        try {
            let dataPassing = {
                username: data.username,
                password: data.password,
                id: data.id,
            };

            let create = await loginData({ data: dataPassing });
            console.log(create);
            cookies.set("refresh_token", create?.token?.refresh_token, {
                path: "/",
                expires: new Date(create?.token?.refresh_token_exp),
            });

            cookies.set("access_token", create?.token?.access_token, {
                path: "/",
                expires: new Date(create?.token?.access_token_exp),
            });

            cookies.set(
                "user",
                JSON.stringify({
                    id: create?.id,
                    name: create?.username,
                    email: create?.email,
                }),
                {
                    path: "/",
                    expires: new Date(create?.token?.refresh_token_exp),
                }
            );

            toast.success("Success to create user!");

            setTimeout(() => {
                window.location.href = "/";
            }, 1000);
        } catch (error) {
            console.log(error);
            toast.error("Failed to create user!", {
                description:
                    error.message ||
                    "There was an issue while creating the product.",
            });
        }
    };

    return (
        <>
            <div className=" relative hidden h-[100vh] flex-col items-center justify-center md:grid lg:max-w-none lg:grid-cols-2 lg:px-0">
                <Link
                    href="/register"
                    className={cn(
                        buttonVariants({ variant: "ghost" }),
                        "absolute right-4 top-4 md:right-8 md:top-8"
                    )}
                >
                    Register
                </Link>
                <div className="relative hidden h-full flex-col bg-muted p-10 text-white dark:border-r lg:flex">
                    <div className="absolute inset-0 bg-zinc-900" />
                    <div className="relative z-20 flex items-center text-lg font-medium">
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="mr-2 h-6 w-6"
                        >
                            <path d="M15 6v12a3 3 0 1 0 3-3H6a3 3 0 1 0 3 3V6a3 3 0 1 0-3 3h12a3 3 0 1 0-3-3" />
                        </svg>
                        Numisroad
                    </div>
                </div>
                <div className="lg:p-8">
                    <div className="mx-auto flex w-full flex-col justify-center space-y-6 md:w-[350px]">
                        <div className="flex flex-col space-y-2 text-center">
                            <h1 className="text-2xl font-semibold tracking-tight">
                                Login an account
                            </h1>
                            <p className="text-sm text-muted-foreground">
                                Enter your email below to login your account
                            </p>
                        </div>
                        <div>
                            <FormWrapper
                                form={forms}
                                onSubmitFunction={handlerSubmitForm}
                            >
                                <div className="w-full mb-4">
                                    <FormRegularInput
                                        form={forms}
                                        labelName={"Username"}
                                        name="username"
                                        placeholder="e.g username"
                                    />
                                </div>
                                <div className="w-full mb-4">
                                    <FormRegularInput
                                        form={forms}
                                        labelName={"Password"}
                                        name="password"
                                        type="password"
                                        placeholder="e.g password"
                                    />
                                </div>
                                <div className="w-full">
                                    <Button className="w-full">Submit</Button>
                                </div>
                            </FormWrapper>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
