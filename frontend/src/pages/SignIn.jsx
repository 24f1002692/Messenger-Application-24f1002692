import { Link } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { useAuth } from "../hooks/useAuth.js";
import { useToast } from "../hooks/useToast.js";
import { signinSchema } from "../validators/authSchema.js";
import { showApiError } from "../errors/formErrors.js";
import AuthForm from "../components/AuthForm.jsx";
import OrDivider from "../components/OrDivider.jsx";
import FormField from "../components/FormField.jsx";
import GoogleButton from "../components/GoogleButton.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import {MailIcon, LockIcon } from "../components/Icons.jsx";

export default function SignIn() {
    const { signin } = useAuth();
    const toast = useToast();

    const { register, handleSubmit, setError, clearErrors, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(signinSchema),
        defaultValues: { identifier: "", password: "" }
    });

    // runs only when the browser-side validation passed
    async function onSubmit(data) {
        try {
            await signin(data.identifier, data.password);
        } catch (err) {
            showApiError(err, { setError, toast });
        }
    }

    // clicking inside a field hides that field's error bubble
    function hideBubbleOnClick(e) {
        if (e.target.name) clearErrors(e.target.name);
    }

    return (
        <AuthForm
            title="Welcome back" subtitle="Sign in to continue to Halo."
            footer={
                <>
                    New to Halo?&nbsp;
                    <Link to="/signup" className="font-semibold text-zinc-900">
                        Create an account
                    </Link>
                </>
            }
        >
            <GoogleButton>
                Sign in with Google
            </GoogleButton>
            <OrDivider />

            <form onSubmit={handleSubmit(onSubmit)} onPointerDown={hideBubbleOnClick} className="space-y-3" noValidate>
                <FormField 
                    icon={<MailIcon />}
                    label="Email or phone" id="identifier" required
                    placeholder="Enter your email or phone"
                    error={errors.identifier?.message}
                    autoComplete="username"
                    {...register("identifier")}
                    readOnly={isSubmitting}
                />

                <FormField
                    icon={<LockIcon />}
                    label="Password" id="password" type="password" required
                    placeholder="Enter your password"
                    error={errors.password?.message}
                    {...register("password")}
                    autoComplete="current-password"
                    readOnly={isSubmitting}
                />

                <div className="flex justify-end">
                    <button
                        type="button"
                        onClick={() => toast.info("Password reset is under development")}
                        className="cursor-pointer text-xs font-medium text-blue-600 hover:underline"
                    >
                        Forgot password?
                    </button>
                </div>

                <SubmitButton loading={isSubmitting}>
                    Sign In
                </SubmitButton>
            </form>
        </AuthForm>
    );
}