import { createBrowserRouter } from "react-router-dom"
import { lazy, Suspense } from "react"
import { getRouteConfig } from "@/router/route.utils"
import Layout from "@/components/organisms/Layout"
import Root from "@/layouts/Root"

const createRoute = ({
  path,
  index,
  element,
  access,
  children,
  ...meta
}) => {
  // Get config for this route
  let configPath;
  if (index) {
    configPath = "/";
  } else {
    configPath = path.startsWith('/') ? path : `/${path}`;
  }

  const config = getRouteConfig(configPath);
  const finalAccess = access || config?.allow;

  const route = {
    ...(index ? { index: true } : { path }),
    element: element ? <Suspense fallback={<div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-background to-secondary">
    <div className="text-center space-y-4">
      <div className="animate-spin h-12 w-12 border-4 border-primary border-t-transparent rounded-full mx-auto" />
      <p className="text-gray-400 text-sm">Loading BetManager Pro...</p>
    </div>
  </div>}>{element}</Suspense> : element,
    handle: {
      access: finalAccess,
      ...meta,
    },
  };

  if (children && children.length > 0) {
    route.children = children;
  }

  return route;
};

// Lazy load components
const Landing = lazy(() => import("@/components/pages/Landing"))
const Dashboard = lazy(() => import("@/components/pages/Dashboard"))
const MyBets = lazy(() => import("@/components/pages/MyBets"))
const Reports = lazy(() => import("@/components/pages/Reports"))
const ProFeatures = lazy(() => import("@/components/pages/ProFeatures"))
const Admin = lazy(() => import("@/components/pages/Admin"))
const Account = lazy(() => import("@/components/pages/Account"))
const NotFound = lazy(() => import("@/components/pages/NotFound"))
const Login = lazy(() => import("@/pages/Login"))
const Signup = lazy(() => import("@/pages/Signup"))
const Callback = lazy(() => import("@/pages/Callback"))
const ErrorPage = lazy(() => import("@/pages/ErrorPage"))
const ResetPassword = lazy(() => import("@/pages/ResetPassword"))
const PromptPassword = lazy(() => import("@/pages/PromptPassword"))

const mainRoutes = [
  createRoute({
    path: "",
    index: true,
    element: <Landing />
  }),
  createRoute({
    path: "dashboard", 
    element: <Dashboard />
  }),
  createRoute({
    path: "bets",
    element: <MyBets />
  }),
  createRoute({
    path: "reports",
    element: <Reports />
  }),
  createRoute({
    path: "pro",
    element: <ProFeatures />
  }),
  createRoute({
    path: "admin",
    element: <Admin />
  }),
  createRoute({
    path: "account", 
    element: <Account />
  }),
  createRoute({
    path: "*",
    element: <NotFound />
  })
]

const routes = [
  {
    path: "/",
    element: <Root />,
    children: [
      createRoute({
        path: "login",
        element: <Login />
      }),
      createRoute({
        path: "signup",
        element: <Signup />
      }),
      createRoute({
        path: "callback",
        element: <Callback />
      }),
      createRoute({
        path: "error",
        element: <ErrorPage />
      }),
      createRoute({
        path: "reset-password/:appId/:fields",
        element: <ResetPassword />
      }),
      createRoute({
        path: "prompt-password/:appId/:emailAddress/:provider",
        element: <PromptPassword />
      }),
      {
        path: "/",
        element: <Layout />,
        children: [...mainRoutes]
      }
    ]
  }
]

export const router = createBrowserRouter(routes)