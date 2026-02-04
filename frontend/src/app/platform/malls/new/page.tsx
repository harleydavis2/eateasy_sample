"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { ArrowLeft, Loader2 } from "lucide-react";
import Link from "next/link";
import { Input, Label } from "@/components/ui/form-elements";

// Zod Schema
const mallSchema = z.object({
    name: z.string().min(3, "Mall name must be at least 3 characters"),
    location: z.string().min(5, "Location must be at least 5 characters"),
    adminEmail: z.string().email("Invalid email for Mall Admin"),
    contactNumber: z.string().regex(/^\d{10}$/, "Must be a valid 10-digit number"),
});

type MallFormValues = z.infer<typeof mallSchema>;

// Mock API Call
const createMall = async (data: MallFormValues) => {
    await new Promise((resolve) => setTimeout(resolve, 1500)); // Simulate delay
    if (data.name.toLowerCase() === "error") throw new Error("Simulated Server Error");
    return { id: Math.floor(Math.random() * 1000), ...data };
};

export default function NewMallPage() {
    const router = useRouter();
    const queryClient = useQueryClient();

    const {
        register,
        handleSubmit,
        formState: { errors },
    } = useForm<MallFormValues>({
        resolver: zodResolver(mallSchema),
    });

    const mutation = useMutation({
        mutationFn: createMall,
        onSuccess: () => {
            // Invalidate malls query to refetch list
            queryClient.invalidateQueries({ queryKey: ["malls"] });
            alert("Mall created successfully!");
            router.push("/platform/malls");
        },
        onError: (error) => {
            alert(`Error: ${error}`);
        },
    });

    const onSubmit = (data: MallFormValues) => {
        mutation.mutate(data);
    };

    return (
        <div className="max-w-2xl mx-auto animate-fade-in">
            <Link href="/platform/malls" className="flex items-center text-muted hover:text-foreground mb-6 transition-colors">
                <ArrowLeft className="w-4 h-4 mr-2" />
                Back to Malls
            </Link>

            <div className="card">
                <h1 className="text-2xl font-bold mb-2">Register New Mall</h1>
                <p className="text-muted mb-6">Enter the details of the new mall property to onboard it.</p>

                <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">

                    {/* Mall Name */}
                    <div>
                        <Label htmlFor="name">Mall Name</Label>
                        <Input
                            id="name"
                            placeholder="e.g. Phoenix Marketcity"
                            {...register("name")}
                        />
                        {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name.message}</p>}
                    </div>

                    {/* Location */}
                    <div>
                        <Label htmlFor="location">Location / Address</Label>
                        <Input
                            id="location"
                            placeholder="e.g. 123 Main St, Downtown"
                            {...register("location")}
                        />
                        {errors.location && <p className="text-red-500 text-xs mt-1">{errors.location.message}</p>}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Admin Email */}
                        <div>
                            <Label htmlFor="adminEmail">Primary Admin Email</Label>
                            <Input
                                id="adminEmail"
                                type="email"
                                placeholder="admin@mall.com"
                                {...register("adminEmail")}
                            />
                            {errors.adminEmail && <p className="text-red-500 text-xs mt-1">{errors.adminEmail.message}</p>}
                        </div>

                        {/* Contact Number */}
                        <div>
                            <Label htmlFor="contactNumber">Contact Number</Label>
                            <Input
                                id="contactNumber"
                                placeholder="9876543210"
                                {...register("contactNumber")}
                            />
                            {errors.contactNumber && <p className="text-red-500 text-xs mt-1">{errors.contactNumber.message}</p>}
                        </div>
                    </div>

                    <div className="pt-4 flex justify-end gap-3">
                        <Link href="/platform/malls" className="btn btn-outline">
                            Cancel
                        </Link>
                        <button
                            type="submit"
                            className="btn btn-primary min-w-[120px]"
                            disabled={mutation.isPending}
                        >
                            {mutation.isPending ? (
                                <>
                                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                                    Saving...
                                </>
                            ) : (
                                "Create Mall"
                            )}
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
}
