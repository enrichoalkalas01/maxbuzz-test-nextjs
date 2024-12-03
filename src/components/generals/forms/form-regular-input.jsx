import { useFormContext } from "react-hook-form";
import {
    FormControl,
    FormDescription,
    FormField,
    FormItem,
    FormLabel,
    FormMessage,
} from "@/components/shadcn/ui/form";
import { Input } from "@/components/shadcn/ui/input";

export const FormRegularInput = ({
    form,
    name = "defaultInput",
    labelName,
    disable = false,
    type = "text",
    placeholder = "input here..",
    className = null,
    classNameInput = null,
    classNameLabel = null,
    decimal = "1",
}) => {
    return (
        <>
            <FormField
                control={form.control}
                name={name}
                render={({ field }) => {
                    return (
                        <>
                            <FormItem className={`${className}`}>
                                <FormLabel className={`${classNameLabel}`}>
                                    {labelName ? labelName : ""}
                                </FormLabel>
                                <FormControl>
                                    <Input
                                        className={classNameInput}
                                        placeholder={placeholder}
                                        disabled={disable}
                                        type={type}
                                        step={decimal}
                                        {...field}
                                    />
                                </FormControl>
                                {/* <FormDescription>
                                    This is your public display name.
                                </FormDescription> */}
                                <FormMessage />
                            </FormItem>
                        </>
                    );
                }}
            />
        </>
    );
};
