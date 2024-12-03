import React from "react";
import { Button } from "@/components/shadcn/ui/button";

const FormButton = ({
    className,
    component,
    variant = "default",
    backUrl = "/",
    position = "right",
}) => {
    return (
        <>
            <div className={className}>
                {component && component}

                {variant === "default" && (
                    <FormButtonVariantOne
                        backUrl={backUrl}
                        position={position}
                    />
                )}

                {variant === "single" && (
                    <FormButtonVariantSingle
                        backUrl={backUrl}
                        position={position}
                    />
                )}
            </div>
        </>
    );
};

const FormButtonVariantOne = ({ backUrl, position = "right" }) => {
    return (
        <>
            <div
                className={`w-full flex ${
                    position === "right" ? "justify-end" : "justify-start"
                }`}
            >
                <Button
                    type="button"
                    variant="outline"
                    className="mr-2"
                    onClick={() => (window.location.href = backUrl || "/")}
                >
                    Cancel
                </Button>
                <Button type="submit">Submit</Button>
            </div>
        </>
    );
};

const FormButtonVariantSingle = ({ backUrl, position = "right" }) => {
    return (
        <>
            <div
                className={`w-full flex ${
                    position === "right" ? "justify-end" : "justify-start"
                }`}
            >
                <Button type="submit">Submit</Button>
            </div>
        </>
    );
};

export default FormButton;
