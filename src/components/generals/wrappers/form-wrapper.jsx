import { Form } from "@/components/shadcn/ui/form";

export const FormWrapper = ({
    children,
    className,
    form,
    onSubmitFunction = () => {},
}) => {
    const { handleSubmit } = form;

    return (
        <>
            <Form {...form}>
                <form
                    className={`${className}`}
                    onSubmit={handleSubmit(onSubmitFunction)}
                >
                    {children}
                </form>
            </Form>
        </>
    );
};
