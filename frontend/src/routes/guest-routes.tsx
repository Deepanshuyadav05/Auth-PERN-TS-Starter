import {Navigate, Outlet} from "react-router";
import {useAuthStore} from "../store/auth-store.ts";

function GuestRoute() {
    const user = useAuthStore((s) => s.user);   // who's logged in? (null = nobody)

    if (user) {
        return <Navigate to="/dashboard" replace />;  // logged in → go to dashboard

    }
    return <Outlet/>

}

export default GuestRoute;

//You might wonder: "What if the user isn't loaded yet, and the bouncer sends me to login by mistake?" That can't happen, because RootLayout sits above these bouncers and shows "Loading..." until the startup check finishes. By
//   the time a bouncer runs, user is already filled in or definitely null