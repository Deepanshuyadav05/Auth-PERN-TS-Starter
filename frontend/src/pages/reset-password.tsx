import {useForm} from "react-hook-form";
import {Link, useSearchParams} from "react-router";
import {resetPassword} from "../api/auth-api.ts";
import {toast} from "sonner";
import {isAxiosError} from "axios";
import {type ResetPasswordFormValues, resetPasswordSchema} from "../schemas/auth-schema.ts";
import {zodResolver} from "@hookform/resolvers/zod";
import {useState} from "react";

function ResetPassword() {
    const {register, handleSubmit, formState:{errors, isSubmitting}} = useForm({
        resolver: zodResolver(resetPasswordSchema),
        defaultValues: {password: ""},
        mode: "onTouched",
    })

    const [isReset, setReset] = useState<boolean>(false)
    const [searchParam] = useSearchParams()
    const token = searchParam.get('token')

    if (!token) {
        return (
            <div>
                <h1>Invalid link</h1>
                <Link to="/forgot-password">Request a new reset link</Link>
            </div>
        )
    }

    const onSubmitHandler = async (data:ResetPasswordFormValues) => {
        try {
            await resetPassword(token, data.password)
            setReset(true)
            toast.success("Password reset successfully")
        }

        catch(error) {
            // isAxiosError checks "did this come from axios?" and then TypeScript lets you read error.response
            const message = isAxiosError(error)
                ? error.response?.data?.message ?? "Something went wrong"
                : "Something went wrong"
            toast.error(message);
        }

    }

    if (isReset) {
        return (
            <div>
                <h1>Password updated</h1>
                <Link to="/login">Log in</Link>
            </div>
        )
    }



    return (
        <div>
            <h1>Reset password</h1>
            <form onSubmit={handleSubmit(onSubmitHandler)} noValidate>
                <div>
                    <label htmlFor="password">New password</label>
                    <input
                        type="password"
                        id="password"
                        placeholder="Enter your new password"
                        {...register("password")}
                    />
                    {errors.password && <p>{errors.password.message}</p>}
                </div>
                <button disabled={isSubmitting} type="submit">{isSubmitting ? "Submitting..." : "Update password"}</button>
                <p>Link expired? <Link to="/forgot-password">Request a new one</Link></p>
            </form>
        </div>
    )
}

export default ResetPassword
