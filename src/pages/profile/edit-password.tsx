import AppLayout from "@/layouts/app-layout";
import { z } from "zod";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button } from "@/components/ui/button.tsx";
import { Input } from "@/components/ui/input.tsx";
import { Field, FieldLabel, FieldError, FieldGroup, FieldDescription } from "@/components/ui/field.tsx";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card.tsx";
import { Loader2, KeyRound } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import apiService from "@/services/api";

/**
 * Zod schema for password update validation.
 * Ensures the new password is at least 8 characters and matches the confirmation.
 */
const updatePasswordSchema = z.object({
    current_password: z.string().min(1, "Current password is required"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    password_confirmation: z.string().min(1, "Please confirm your password"),
}).refine((data) => data.password === data.password_confirmation, {
    message: "Passwords do not match",
    path: ["password_confirmation"],
});

type UpdatePasswordValues = z.infer<typeof updatePasswordSchema>;

const EditPassword = () => {
    const {
        register,
        handleSubmit,
        reset,
        setError,
        formState: { errors },
    } = useForm<UpdatePasswordValues>({
        resolver: zodResolver(updatePasswordSchema),
        defaultValues: {
            current_password: "",
            password: "",
            password_confirmation: "",
        },
    });

    const mutation = useMutation({
        mutationFn: async (data: UpdatePasswordValues) => {
            await apiService.patch("/users/me/password", data);
        },
        onSuccess: () => {
            reset();
        },
        onError: (error: any) => {
            if (error.response?.data?.errors) {
                Object.entries(error.response.data.errors).forEach(([key, messages]) => {
                    setError(key as keyof UpdatePasswordValues, {
                        type: "server",
                        message: (messages as string[])[0],
                    });
                });
            }
        },
    });

    const onSubmit = async (data: UpdatePasswordValues) => {
        await mutation.mutateAsync(data);
    };

    return (
        <AppLayout>
            <div className="max-w-2xl mx-auto p-4 space-y-8">
                <Card className="shadow-sm border-muted/60">
                    <CardHeader>
                        <div className="flex items-center gap-2 mb-1">
                            <KeyRound className="w-5 h-5 text-primary" />
                            <CardTitle className="text-xl">Change Password</CardTitle>
                        </div>
                        <CardDescription>
                            Ensure your account is using a long, random password to stay secure.
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
                            <FieldGroup>
                                <Field>
                                    <FieldLabel htmlFor="current_password">Current Password</FieldLabel>
                                    <Input
                                        id="current_password"
                                        type="password"
                                        {...register("current_password")}
                                        placeholder="••••••••"
                                        aria-invalid={!!errors.current_password}
                                    />
                                    <FieldError errors={[errors.current_password]} />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="password">New Password</FieldLabel>
                                    <Input
                                        id="password"
                                        type="password"
                                        {...register("password")}
                                        placeholder="••••••••"
                                        aria-invalid={!!errors.password}
                                    />
                                    <FieldDescription>At least 8 characters long</FieldDescription>
                                    <FieldError errors={[errors.password]} />
                                </Field>

                                <Field>
                                    <FieldLabel htmlFor="password_confirmation">Confirm New Password</FieldLabel>
                                    <Input
                                        id="password_confirmation"
                                        type="password"
                                        {...register("password_confirmation")}
                                        placeholder="••••••••"
                                        aria-invalid={!!errors.password_confirmation}
                                    />
                                    <FieldError errors={[errors.password_confirmation]} />
                                </Field>
                            </FieldGroup>

                            <Button type="submit" disabled={mutation.isPending} className="w-full sm:w-auto relative overflow-hidden">
                                {mutation.isPending ? (
                                    <>
                                        <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                                        Updating...
                                    </>
                                ) : (
                                    "Update Password"
                                )}
                            </Button>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </AppLayout>
    )
}

export default EditPassword