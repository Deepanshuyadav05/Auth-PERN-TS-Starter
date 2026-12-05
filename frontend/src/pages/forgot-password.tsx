import {useForm} from "react-hook-form";
import { Link } from "react-router";
import {forgotPassword} from "../api/auth-api.ts";
import {isAxiosError} from "axios";
import {toast} from "sonner";
import {useState} from "react";
import {zodResolver} from "@hookform/resolvers/zod";
import {forgotPasswordSchema, type ForgotPasswordFormValues} from "../schemas/auth-schema.ts";

function ForgotPassword() {

    const {register, handleSubmit, formState: {errors, isSubmitting}} = useForm({
        resolver: zodResolver(forgotPasswordSchema),
        defaultValues: {email: ""},
        mode: "onTouched",

    })
    const [resetEmail, setResetEmail] = useState<string | null>(null);

    const onSubmitHandler = async(data:ForgotPasswordFormValues) => {
        try {
            await forgotPassword(data.email)
            setResetEmail(data.email)
        }
        catch(error) {
            // isAxiosError checks "did this come from axios?" and then TypeScript lets you read error.response
            const message = isAxiosError(error)
                ? error.response?.data?.message ?? "Something went wrong"
                : "Something went wrong"
            toast.error(message);
        }
    }

    if(resetEmail){
        return (
            <div>
                <h1>Check your email</h1>
                <p>If an account exists for <b>{resetEmail}</b>, We've sent a reset link. It expires in 15 minutes.</p>
                <Link to="/login">Back to login</Link>
            </div>
        )
    }

    return (
        <div>
            <h1>Forgot password</h1>
            <form onSubmit={handleSubmit(onSubmitHandler)} noValidate>
                <div>
                    <label htmlFor="email">Email</label>
                    <input
                        id="email"
                        type="email"
                        placeholder="Enter your email here"
                        {...register("email")}
                    />
                    {errors.email && <p>{errors.email.message}</p>}
                </div>
                <button disabled={isSubmitting} type="submit">{isSubmitting ? "Sending..." : "Send reset link"}</button>
                <p>Already know the password{" "} <Link to="/login">Login</Link></p>
            </form>
        </div>
    )
}

export default ForgotPassword
