import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {Field, FieldDescription, FieldGroup, FieldLabel, FieldError} from "@/components/ui/field.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import GuestLayout from "@/layouts/guest-layout.tsx";
import { Link } from "react-router-dom";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { useAuth } from "@/contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import {useMutation} from "@tanstack/react-query";

const registerSchema = z.object({
    first_name: z.string().min(2, "First name must be at least 2 characters"),
    last_name: z.string().min(2, "Last name must be at least 2 characters"),
    email: z.email("Email is invalid"),
    date_of_birth: z.string().min(1, "Date of birth is required"),
    password: z.string().min(8, "Password must be at least 8 characters"),
    password_confirmation: z.string().min(8, "Password confirmation must be at least 8 characters"),
}).refine((data) => data.password === data.password_confirmation, {
    message: "Passwords don't match",
    path: ["password_confirmation"],
});

export type RegisterSchema = z.infer<typeof registerSchema>;

function Register() {
    const { register: registerUser } = useAuth();
    const navigate = useNavigate();
    const {
        register,
        handleSubmit,
        setError,
        formState: { errors, isSubmitting },
    } = useForm<RegisterSchema>({
        resolver: zodResolver(registerSchema),
        defaultValues: {
            first_name: "",
            last_name: "",
            email: "",
            date_of_birth: "",
            password: "",
            password_confirmation: "",
        },
    });

    const registerMutation = useMutation({
        mutationFn: registerUser,
        onSuccess: () => {
            navigate("/login");
        },
        onError: (error: any) => {
            if (error.response?.data?.errors) {
                Object.entries(error.response.data.errors).forEach(([key, messages]) => {
                    setError(key as keyof RegisterSchema, {
                        type: "server",
                        message: (messages as string[])[0],
                    });
                });
            }
        },
    });

    return (
        <GuestLayout>
            <div className="flex flex-col gap-6">
                <Card>
                    <CardHeader>
                        <CardTitle>Create an account</CardTitle>
                        <CardDescription>
                            Enter your details below to create your account
                        </CardDescription>
                    </CardHeader>
                    <CardContent>
                        <form onSubmit={handleSubmit(async (data) => await registerMutation.mutateAsync(data))}>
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
                                <Field>
                                    <FieldLabel htmlFor="password">Password</FieldLabel>
                                    <Input
                                        id="password"
                                        type="password"
                                        placeholder="********"
                                        aria-invalid={!!errors.password}
                                        {...register("password")}
                                    />
                                    <FieldError errors={[errors.password]} />
                                </Field>
                                <Field>
                                    <FieldLabel htmlFor="password_confirmation">Confirm Password</FieldLabel>
                                    <Input
                                        id="password_confirmation"
                                        type="password"
                                        placeholder="********"
                                        aria-invalid={!!errors.password_confirmation}
                                        {...register("password_confirmation")}
                                    />
                                    <FieldError errors={[errors.password_confirmation]} />
                                </Field>
                                <Field>
                                    <Button type="submit" disabled={isSubmitting} className="w-full">
                                        {isSubmitting ? "Creating account..." : "Register"}
                                    </Button>
                                    <Button variant="outline" type="button" className="w-full" onClick={() => window.location.href='http://localhost:8000/api/auth/google'}>
                                        Sign up with Google
                                    </Button>
                                    <FieldDescription className="text-center">
                                        Already have an account? <Link to="/login" className="underline underline-offset-4 hover:text-primary">Login</Link>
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

export default Register;

