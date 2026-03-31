import {Card, CardContent, CardDescription, CardHeader, CardTitle} from "@/components/ui/card.tsx";
import {Field, FieldDescription, FieldGroup, FieldLabel, FieldError} from "@/components/ui/field.tsx";
import {Input} from "@/components/ui/input.tsx";
import {Button} from "@/components/ui/button.tsx";
import GuestLayout from "@/layouts/guest-layout.tsx";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";

const loginSchema = z.object({
    email: z.email("Email is invalid"),
    password: z.string().min(4, "Password must be at least 4 characters"),
});

type LoginSchema = z.infer<typeof loginSchema>;

function Login() {
    const {
        register,
        handleSubmit,
        formState: { errors, isSubmitting },
    } = useForm<LoginSchema>({
        resolver: zodResolver(loginSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const onSubmit = async (data: LoginSchema) => {
        try {
            console.log("Update profile data:", data);
            // Simulate API call
            await new Promise((resolve) => setTimeout(resolve, 1500));
            alert("Profile updated successfully!");
        } catch (error) {
            console.error("Failed to update profile:", error);
        }
    };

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
                        <form onSubmit={handleSubmit(onSubmit)}>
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
                                <Field>
                                    <Button type="submit" disabled={isSubmitting}>
                                        {isSubmitting ? "Logging in..." : "Login"}
                                    </Button>
                                    <Button variant="outline" type="button">
                                        Login with Google
                                    </Button>
                                    <FieldDescription className="text-center">
                                        Don&apos;t have an account? <a href="/register" className="underline underline-offset-4 hover:text-primary">Sign up</a>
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
