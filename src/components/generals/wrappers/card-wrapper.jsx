import React from "react";
import {
    Card,
    CardContent,
    CardHeader,
    CardFooter,
} from "@/components/shadcn/ui/card";
import { Button } from "@/components/shadcn/ui/button";
import { FaChevronCircleLeft } from "react-icons/fa";

const CardWrapper = ({
    children,
    headerStatus = false,
    headerComponent,
    headerTitle = "Title here",
    headerSubTitle = "Sub title here",
    footerStatus = false,
    footerText,
    footerComponent,
    className,
    classNameContent,
    classNameFooter,
    classNameHeader,
    backStatus = false,
    backUrl,
    backText = "Back",
    buttonUrl,
    buttonTopStatus = false,
}) => {
    return (
        <>
            <Card className={className}>
                <div className="flex w-full items-center">
                    {backStatus && (
                        <a
                            className="pt-4 pl-4 flex items-center"
                            href={backUrl ?? "/"}
                        >
                            <FaChevronCircleLeft className="mr-2" />
                            {backText}
                        </a>
                    )}
                    {/* Set Activeable Component For Header */}
                    {headerStatus && (
                        <CardHeader
                            className={`p-0 pt-4 px-4 ${classNameHeader}`}
                        >
                            {/* If header component is null, change into text mode */}
                            {!headerComponent && (
                                <div className="flex items-center justify-between space-y-2">
                                    <div>
                                        <h2 className="text-2xl font-bold tracking-tight">
                                            <span>{headerTitle}</span>
                                        </h2>
                                        <p className="text-muted-foreground">
                                            <span>{headerSubTitle}</span>
                                        </p>
                                    </div>
                                </div>
                            )}
                            {/* If header component is not null, change all text mode into component mode */}
                            {headerComponent}
                        </CardHeader>
                    )}
                    {buttonTopStatus && (
                        <>
                            <div className="pt-4 px-4 w-full flex justify-end">
                                <Button
                                    onClick={() =>
                                        (window.location.href = `${buttonUrl}`)
                                    }
                                >
                                    Create
                                </Button>
                            </div>
                        </>
                    )}
                </div>

                {/* Content Based On Component Children */}
                <CardContent className={`py-4 px-4 ${classNameContent}`}>
                    {children}
                </CardContent>

                {/* Set Activeable Component For Footer */}
                {footerStatus && (
                    <CardFooter className={`p-0 pb-4 px-4 ${classNameFooter}`}>
                        {/* If footer component is null, change into text mode */}
                        {!footerComponent && <span>{footerText}</span>}
                        {/* If footer component exist, change text mode into component mode */}
                        {footerComponent}
                    </CardFooter>
                )}
            </Card>
        </>
    );
};

export default CardWrapper;
