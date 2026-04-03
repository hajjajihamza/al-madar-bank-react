import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {Field, FieldDescription, FieldError, FieldGroup, FieldLabel} from "@/components/ui/field.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import GuestLayout from "@/layouts/guest-layout.tsx";
import {Link, useNavigate} from "react-router-dom";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import * as z from "zod";
import {useMutation} from "@tanstack/react-query";
import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {AlertCircleIcon} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const loginSchema = z.object({
    email: z.email("Email is invalid"),
    password: z.string().min(4, "Password must be at least 4 characters"),
});

export type LoginSchema = z.infer<typeof loginSchema>;

function Login() {
    const navigate = useNavigate();
    const { login } = useAuth();
    const {
        register,
        handleSubmit,
        resetField,
        formState: { errors, isSubmitting },
    } = useForm<LoginSchema>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const loginMutation = useMutation({
        mutationFn: login,
        onSuccess: () => {
            navigate('/profile', { replace: true });
        },
        onError: (error) => {
            console.error(error);
            resetField("password");
        },
    });

    return (
        <GuestLayout>
            <div className="flex flex-col gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Login to your account</CardTitle>
                        <CardDescription>
                            Enter your email below to login to your account
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(async (data) => await loginMutation.mutateAsync(data))}>
                            <FieldGroup>
                                <Field>
                                    <FieldLabel htmlFor="email">Email</FieldLabel>
                                    <Input
                                        id="email"
                                        type="email"
                                        placeholder="m@example.com"
                                        aria-invalid={!!errors.email}
                                        {...register("email")}
                                    />
                                    <FieldError errors={[errors.email]} />
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="password">Password</FieldLabel>
                                    <Input
                                        id="password"
                                        type="password"
                                        aria-invalid={!!errors.password}
                                        {...register("password")}
                                    />
                                    <FieldError errors={[errors.password]} />
                                </Field>

                                {loginMutation.isError && (
                                    <Alert variant="destructive" className="max-w-md">
                                        <AlertCircleIcon />
                                        <AlertTitle>Login failed</AlertTitle>
                                        <AlertDescription>
                                            {loginMutation.error?.message}
                                        </AlertDescription>
                                    </Alert>
                                )}

                                <Field>
                                    <Button type="submit" disabled={isSubmitting}>
                                        {isSubmitting ? "Logging in..." : "Login"}
                                    </Button>
                                    <Button variant="outline" type="button">
                                        Login with Google
                                    </Button>
                                    <FieldDescription className="text-center">
                                        Don&apos;t have an account? <Link to="/register" className="underline underline-offset-4 hover:text-primary">Sign up</Link>
                                    </FieldDescription>
                                </Field>
                            </FieldGroup>
                        </form>
                    </CardContent>
                </Card>
            </div>
        </GuestLayout>
    );
}

export default Login;
