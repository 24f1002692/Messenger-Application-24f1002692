import { useEffect } from "react";
import { Link, useLocation, useNavigate, useOutletContext } from "react-router";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { signupSchema } from "../validators/authSchema.js";

import AuthForm from "../components/AuthForm.jsx";
import OrDivider from "../components/OrDivider.jsx";
import FormField from "../components/FormField.jsx";
import GoogleButton from "../components/GoogleButton.jsx";
import SubmitButton from "../components/SubmitButton.jsx";
import { UserIcon, MailIcon, PhoneIcon, LockIcon } from "../components/Icons.jsx";

export default function SignUp() {
    const navigate = useNavigate();
    const { state } = useLocation();
    const { draft, setDraft } = useOutletContext();
    const { register, handleSubmit, setError, clearErrors, formState: { errors, isSubmitting } } = useForm({
        resolver: zodResolver(signupSchema),
        defaultValues: draft ?? { username: "", email: "", phone: "", password: "" }
    });
    
    useEffect(() => {
        Object.entries(state?.fieldErrors ?? {}).forEach(([name, messages]) => {
            setError(name, { type: "server", message: messages[0] });
        });
    }, [state, setError]);

    function onSubmit(data) {
        setDraft(data);
        navigate("/welcome");
    }

    function hideBubbleOnClick(e) {
        if (e.target.name) clearErrors(e.target.name);
    }

    return (
        <AuthForm 
            title="Create account" subtitle="It takes less than a minute."
            footer={<>Already have an account? <Link to="/signin" className="font-semibold text-zinc-900">Log in</Link></>}
        >
            <GoogleButton>Sign up with Google</GoogleButton>
            <OrDivider />
            <form onSubmit={handleSubmit(onSubmit)} onPointerDown={hideBubbleOnClick} className="space-y-3" noValidate>
                <FormField
                    icon={<UserIcon/>}
                    label="Username" id="username" required
                    placeholder="Set a username starts with a letter"
                    autoComplete="username"
                    readOnly={isSubmitting}
                    error={errors.username?.message}
                    {...register("username")}
                />

                <FormField
                    icon={<MailIcon/>}
                    label="Email" id="email" type="email" required
                    placeholder="Enter your email" autoComplete="email"
                    readOnly={isSubmitting}
                    error={errors.email?.message}
                    {...register("email")}
                />

                <FormField
                    icon={<PhoneIcon/>}
                    label="Phone" id="phone" type="tel" required
                    placeholder="Enter your phone number" autoComplete="tel"
                    readOnly={isSubmitting}
                    error={errors.phone?.message}
                    {...register("phone")}
                />

                <FormField
                    icon={<LockIcon/>}
                    label="Password" id="password" type="password" required
                    placeholder="8+ characters, a letter and a number"
                    autoComplete="new-password"
                    readOnly={isSubmitting}
                    error={errors.password?.message}
                    {...register("password")}
                />

                <SubmitButton loading={isSubmitting}>
                    Sign Up
                </SubmitButton>
            </form>
        </AuthForm>
    );
}