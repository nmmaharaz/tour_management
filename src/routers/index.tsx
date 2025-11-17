import App from "@/App";
import AdminLayout from "@/components/layout/AdminLayout";
import about from "@/pages/About";
import Analytics from "@/pages/Analytics";
import login from "@/pages/Login";
import Registration from "@/pages/Registration";
import Verify from "@/pages/Verify";
import { createBrowserRouter } from "react-router";

export const router = createBrowserRouter([
    {
        Component: App,
        path: "/",
        children: [
            {
                path: "about",
                Component: about
            }
        ]
    },
    {
        Component: login,
        path: "/login",
    },
    {
        Component: Registration,
        path: "/registration",
    },
    {
        Component: Verify,
        path: "/verify"
    },
    // {
    //     Component: login,
    //     path: "/registration",
    // },
    {
        Component: AdminLayout,
        path: "/admin",
        children: [
            {
                path: "analytics",
                Component: Analytics
            }
        ]
    }
])