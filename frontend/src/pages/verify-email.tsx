import {useEffect, useRef, useState} from "react";
import {verifyEmail} from "../api/auth-api.ts";
import {Link, useSearchParams} from "react-router";
import {isAxiosError} from "axios";
import {toast} from "sonner";

function VerifyEmail() {

    const [status, setStatus] = useState<"loading" | "success" | "error">("loading")
    const [searchParam] = useSearchParams()
    //tackling react strick mode problem with use ref
    const hasRun = useRef<boolean>(false)   //1. create the flag
    const [errorMessage, setErrorMessage] = useState<string>("")   //to show final error msg on screen

    useEffect(() => {
        if (hasRun.current) return   //2. already ran? stop here
        hasRun.current = true        //3. mark it as ran
        async function fetchData() {
            try {
                const token = searchParam.get('token')
                if(!token) {
                    setStatus("error")
                    setErrorMessage("Verification link is missing a token")
                    return
                }
                await verifyEmail(token)
                setStatus("success")
                toast.success("Email verified successfully.")
            }
            catch(error){
                // isAxiosError checks "did this come from axios?" and then TypeScript lets you read error.response
                const message = isAxiosError(error)
                    ? error.response?.data?.message ?? "Something went wrong"
                    : "Something went wrong"
                toast.error(message);
                setStatus("error")
                setErrorMessage(message)
            }

        }
        fetchData()


    },[])
    if (status === "loading") return <p>Verifying your email...</p>
    if(status === "success"){
        return (
            <div>
                <h1>Email is verified</h1>
                <p>
                    Click here and head back to login page <Link to="/login">Login</Link>
                </p>
            </div>
        )
    }

    return (
        <div>
            <h1>Verification failed</h1>
            <p>{errorMessage}</p>
            <Link to="/login">Back to login</Link>
        </div>
    )
}

export default VerifyEmail
