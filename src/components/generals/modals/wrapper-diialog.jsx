"use client";

import React, { useEffect } from "react";
import * as VisuallyHidden from "@radix-ui/react-visually-hidden";

import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogPortal,
    DialogOverlay,
} from "@/components/shadcn/ui/dialog";

import { Button } from "@/components/shadcn/ui/button";
import { useDialogStore } from "@/utils/stores/modal";

export const WrapperDialog = () => {
    const {
        dialog_status,
        setDialogStatus,
        component,
        headerActive,
        headerTitle,
        headerSubTitle,
        headerComponent,
        footerActive,
        footerComponent,
    } = useDialogStore();

    // useEffect(() => {
    //     setDialogStatus({ value: true });
    // }, []);

    return (
        <Dialog open={dialog_status} onOpenChange={setDialogStatus}>
            <DialogPortal>
                <DialogOverlay className="fixed inset-0 bg-black-400 bg-opacity-30" />
                <DialogContent className="">
                    {/* Visually Hidden Title for Accessibility */}
                    <VisuallyHidden.Root>
                        <DialogTitle>
                            {headerTitle || "Default Dialog Title"}
                        </DialogTitle>
                    </VisuallyHidden.Root>

                    {/* Visually Hidden Description for Accessibility */}
                    <VisuallyHidden.Root>
                        <DialogDescription>
                            {headerSubTitle || "Default Dialog Description"}
                        </DialogDescription>
                    </VisuallyHidden.Root>

                    {/* Header */}
                    {headerActive &&
                        (headerComponent ? (
                            headerComponent
                        ) : (
                            <DialogHeader>
                                {headerTitle && (
                                    <DialogTitle>{headerTitle}</DialogTitle>
                                )}
                                {headerSubTitle && (
                                    <DialogDescription>
                                        {headerSubTitle}
                                    </DialogDescription>
                                )}
                            </DialogHeader>
                        ))}

                    {/* Content */}
                    <div className="w-full">{component}</div>

                    {/* Footer */}
                    {footerActive &&
                        (footerComponent ? (
                            footerComponent
                        ) : (
                            <DialogFooter>
                                <Button onClick={() => setActive(false)}>
                                    Tutup
                                </Button>
                            </DialogFooter>
                        ))}
                </DialogContent>
            </DialogPortal>
        </Dialog>
    );
};
