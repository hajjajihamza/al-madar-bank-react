import AppLayout from "@/layouts/app-layout";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { Field, FieldGroup, FieldError, FieldLabel } from "@/components/ui/field.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Button } from "@/components/ui/button.tsx";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { User as UserIcon, Loader2 } from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";
import { useMutation } from "@tanstack/react-query";
import apiService from "@/services/api";
import type { User } from "@/types/user";
import { queryClient } from "@/lib/react-query";

const updateProfileSchema = z.object({
    first_name: z.string().min(2, "First name must be at least 2 characters"),
    last_name: z.string().min(2, "Last name must be at least 2 characters"),
    email: z.email("Email is invalid"),
    date_of_birth: z.string().min(1, "Date of birth is required"),
});

type UpdateProfileSchema = z.infer<typeof updateProfileSchema>;

export default function EditProfile() {
    const { user } = useAuth();
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<UpdateProfileSchema>({
        resolver: zodResolver(updateProfileSchema),
        defaultValues: {
            first_name: user?.first_name || "",
            last_name: user?.last_name || "",
            email: user?.email || "",
            date_of_birth: user?.date_of_birth || "",
        },
    });

    const updateProfileMutation = useMutation({
        mutationFn: (data: UpdateProfileSchema) => apiService.patch<User>(`/users/me`, data),
        onSuccess: () => {
            queryClient.invalidateQueries({ queryKey: ['auth-user'] });
        },
        onError: (error: any) => {
            if (error.response?.data?.errors) {
                Object.entries(error.response.data.errors).forEach(([key, messages]) => {
                    setError(key as keyof UpdateProfileSchema, {
                        type: "server",
                        message: (messages as string[])[0],
                    });
                });
            }
        },
    });

    return (
        <AppLayout>
            <div className="max-w-2xl mx-auto p-4 space-y-8">
                <Card className="shadow-sm border-muted/60">
                    <CardHeader>
                        <div className="flex items-center gap-2 mb-1">
                            <UserIcon className="w-5 h-5 text-primary" />
                            <CardTitle className="text-xl">Update Profile</CardTitle>
                        </div>
                        <CardDescription>
                            Update your personal information to keep your profile up to date.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(async (data) => await updateProfileMutation.mutateAsync(data))} className="space-y-6">
                            <FieldGroup>
                                <div className="grid grid-cols-2 gap-4">
                                    <Field>
                                        <FieldLabel htmlFor="first_name">First Name</FieldLabel>
                                        <Input
                                            id="first_name"
                                            placeholder="First Name"
                                            aria-invalid={!!errors.first_name}
                                            {...register("first_name")}
                                        />
                                        <FieldError errors={[errors.first_name]} />
                                    </Field>
                                    <Field>
                                        <FieldLabel htmlFor="last_name">Last Name</FieldLabel>
                                        <Input
                                            id="last_name"
                                            placeholder="Last Name"
                                            aria-invalid={!!errors.last_name}
                                            {...register("last_name")}
                                        />
                                        <FieldError errors={[errors.last_name]} />
                                    </Field>
                                </div>
                                <Field>
                                    <FieldLabel htmlFor="email">Email</FieldLabel>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="Email"
                                        aria-invalid={!!errors.email}
                                        {...register("email")}
                                    />
                                    <FieldError errors={[errors.email]} />
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="date_of_birth">Date of Birth</FieldLabel>
                                    <Input
                                        id="date_of_birth"
                                        type="date"
                                        aria-invalid={!!errors.date_of_birth}
                                        {...register("date_of_birth")}
                                    />
                                    <FieldError errors={[errors.date_of_birth]} />
                                </Field>
                            </FieldGroup>
                            <div className="flex items-center gap-4">
                                <Button type="submit" disabled={isSubmitting} className="w-full sm:w-auto">
                                    {isSubmitting ? (
                                        <>
                                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                            Updating...
                                        </>
                                    ) : (
                                        "Update Profile"
                                    )}
                                </Button>
                            </div>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    )
}