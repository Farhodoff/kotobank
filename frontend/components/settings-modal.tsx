"use client"

import * as React from "react"
import * as DialogPrimitive from "@radix-ui/react-dialog"
import * as TabsPrimitive from "@radix-ui/react-tabs"
import * as SwitchPrimitive from "@radix-ui/react-switch"
import { X, Settings, Download, FileText, Layers } from "lucide-react"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"

const Dialog = DialogPrimitive.Root
const DialogTrigger = DialogPrimitive.Trigger
const DialogPortal = DialogPrimitive.Portal
const DialogOverlay = React.forwardRef<
    React.ElementRef<typeof DialogPrimitive.Overlay>,
    React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay>
>(({ className, ...props }, ref) => (
    <DialogPrimitive.Overlay
        ref={ref}
        className={cn(
            "fixed inset-0 z-50 bg-black/80 backdrop-blur-sm data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0",
            className
        )}
        {...props}
    />
))
DialogOverlay.displayName = DialogPrimitive.Overlay.displayName

const DialogContent = React.forwardRef<
    React.ElementRef<typeof DialogPrimitive.Content>,
    React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>
>(({ className, children, ...props }, ref) => (
    <DialogPortal>
        <DialogOverlay />
        <DialogPrimitive.Content
            ref={ref}
            className={cn(
                "fixed left-[50%] top-[50%] z-50 grid w-full max-w-2xl translate-x-[-50%] translate-y-[-50%] gap-4 border border-white/10 bg-[#0d0b14] p-0 shadow-2xl duration-200 data-[state=open]:animate-in data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:fade-in-0 data-[state=closed]:zoom-out-95 data-[state=open]:zoom-in-95 data-[state=closed]:slide-out-to-left-1/2 data-[state=closed]:slide-out-to-top-[48%] data-[state=open]:slide-in-from-left-1/2 data-[state=open]:slide-in-from-top-[48%] sm:rounded-2xl",
                className
            )}
            {...props}
        >
            {children}
        </DialogPrimitive.Content>
    </DialogPortal>
))
DialogContent.displayName = DialogPrimitive.Content.displayName

const Switch = React.forwardRef<
    React.ElementRef<typeof SwitchPrimitive.Root>,
    React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>
>(({ className, ...props }, ref) => (
    <SwitchPrimitive.Root
        className={cn(
            "peer inline-flex h-6 w-11 shrink-0 cursor-pointer items-center rounded-full border-2 border-transparent transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-pink-500 data-[state=unchecked]:bg-slate-700",
            className
        )}
        {...props}
        ref={ref}
    >
        <SwitchPrimitive.Thumb
            className={cn(
                "pointer-events-none block h-5 w-5 rounded-full bg-white shadow-lg ring-0 transition-transform data-[state=checked]:translate-x-5 data-[state=unchecked]:translate-x-0"
            )}
        />
    </SwitchPrimitive.Root>
))
Switch.displayName = SwitchPrimitive.Root.displayName

export function SettingsModal() {
    return (
        <Dialog>
            <DialogTrigger asChild>
                <Button variant="ghost" size="icon" className="rounded-full">
                    <Settings className="w-5 h-5" />
                </Button>
            </DialogTrigger>
            <DialogContent>
                <div className="flex items-center justify-between border-b border-white/10 px-6 py-4">
                    <h2 className="text-lg font-semibold flex items-center gap-2">
                        <Settings className="w-5 h-5 text-pink-500" />
                        Export & Report Settings
                    </h2>
                    <DialogPrimitive.Close className="rounded-sm opacity-70 ring-offset-background transition-opacity hover:opacity-100 focus:outline-none disabled:pointer-events-none data-[state=open]:bg-accent data-[state=open]:text-muted-foreground">
                        <X className="h-4 w-4" />
                        <span className="sr-only">Close</span>
                    </DialogPrimitive.Close>
                </div>

                <div className="px-6 py-6">
                    <div className="grid gap-8 md:grid-cols-2">
                        {/* Flashcard Settings */}
                        <div className="space-y-6">
                            <h3 className="font-semibold flex items-center gap-2 text-blue-400">
                                <Layers className="w-4 h-4" /> Flashcard Settings
                            </h3>

                            <div className="space-y-4">
                                <div className="grid grid-cols-3 gap-2 bg-secondary/20 p-1 rounded-lg">
                                    {['Anki', 'CSV', 'JSON'].map((fmt) => (
                                        <button key={fmt} className={cn(
                                            "px-3 py-1.5 rounded-md text-sm font-medium transition-all",
                                            fmt === 'Anki' ? 'bg-blue-600 text-white shadow-lg' : 'hover:bg-white/5 text-muted-foreground'
                                        )}>
                                            {fmt}
                                        </button>
                                    ))}
                                </div>

                                <div className="space-y-4 pt-2">
                                    <div className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-white/5">
                                        <span className="text-sm">Furigana Readings</span>
                                        <Switch defaultChecked />
                                    </div>
                                    <div className="flex items-center justify-between p-3 rounded-lg border border-white/5 bg-white/5">
                                        <span className="text-sm">Uzbek Meanings</span>
                                        <Switch defaultChecked />
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* PDF Settings */}
                        <div className="space-y-6">
                            <h3 className="font-semibold flex items-center gap-2 text-pink-400">
                                <FileText className="w-4 h-4" /> PDF Report Settings
                            </h3>

                            <div className="space-y-4">
                                <div className="flex items-center justify-between">
                                    <label className="text-sm text-muted-foreground">Include Example Sentences</label>
                                    <Switch defaultChecked />
                                </div>
                                <div className="flex items-center justify-between">
                                    <label className="text-sm text-muted-foreground">Kanji Stroke Order</label>
                                    <Switch defaultChecked />
                                </div>
                                <div className="p-4 rounded-xl bg-pink-500/10 border border-pink-500/20 text-xs text-pink-200 mt-4">
                                    You&apos;re exporting <strong>124 JLPT N3</strong> vocabulary items.
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                <div className="border-t border-white/10 px-6 py-4 flex justify-end gap-2 bg-white/5">
                    <DialogPrimitive.Close asChild>
                        <Button variant="ghost">Cancel</Button>
                    </DialogPrimitive.Close>
                    <Button variant="glow" className="bg-blue-600 hover:bg-blue-700 shadow-blue-900/20">
                        <Download className="w-4 h-4 mr-2" />
                        Export to Anki
                    </Button>
                </div>
            </DialogContent>
        </Dialog>
    )
}
