import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {Field, FieldDescription, FieldError, FieldGroup, FieldLabel} from "@/components/ui/field.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import GuestLayout from "@/layouts/guest-layout.tsx";
import {Link, useNavigate, useSearchParams} from "react-router-dom";
import {useEffect} from "react";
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
    const { login, loginWithToken } = useAuth();
    const [searchParams] = useSearchParams();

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

    useEffect(() => {
        const handleTokenLogin = async () => {
            const token = searchParams.get('token');
            if (token) {
                await loginWithToken(token);
                navigate('/profile', { replace: true });
            }
        };

        handleTokenLogin();
    }, [searchParams, loginWithToken, navigate]);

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
                                    <Button variant="outline" type="button" className="w-full" onClick={() => window.location.href = 'http://localhost:8000/api/auth/google'}>
                                        <svg className="mr-2 h-4 w-4" aria-hidden="true" focusable="false" data-prefix="fab" data-icon="google" role="img" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 488 512">
                                            <path fill="currentColor" d="M488 261.8C488 403.3 391.1 504 248 504 110.8 504 0 393.2 0 256S110.8 8 248 8c66.8 0 123 24.5 166.3 64.9l-67.5 64.9C258.5 52.6 94.3 116.6 94.3 256c0 86.5 69.1 156.6 153.7 156.6 98.2 0 135-70.4 140.8-106.9H248v-85.3h236.1c2.3 12.7 3.9 24.9 3.9 41.4z"></path>
                                        </svg>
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
