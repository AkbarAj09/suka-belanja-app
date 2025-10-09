import { useState, useEffect } from "react";
import { Routes, Route, Navigate, useLocation } from "react-router-dom";
import { ThemeProvider } from "@mui/material/styles";
import CssBaseline from "@mui/material/CssBaseline";
import Icon from "@mui/material/Icon";
import MDBox from "components/MDBox";
import CircularProgress from "@mui/material/CircularProgress";

import Sidenav from "examples/Sidenav";
import Configurator from "examples/Configurator";
import SIDENAV_ROUTES from "routes";

import { useAuth } from "context/AuthContext";
import ProtectedRoute from "./ProtectedRoutes";
import PublicRoute from "./PublicRoute";
import { useMaterialUIController, setLayout } from "context";

import brandWhite from "assets/images/logo-ct.png";
import brandDark from "assets/images/logo-ct-dark.png";

import SignIn from "pages/auth/login";
import SignUp from "pages/auth/register";

export default function App() {
  const { user, loading } = useAuth();
  const [controller, dispatch] = useMaterialUIController();
  const {
    miniSidenav,
    layout,
    openConfigurator,
    sidenavColor,
    transparentSidenav,
    whiteSidenav,
    darkMode,
    theme,
    themeDark,
  } = controller;
  const [onMouseEnter, setOnMouseEnter] = useState(false);
  const { pathname } = useLocation();

  useEffect(() => {
    setLayout(dispatch, pathname.includes("/authentication") ? "page" : "dashboard");
  }, [pathname, dispatch]);

  const handleOnMouseEnter = () => {
    if (miniSidenav && !onMouseEnter) {
      // Sidenav logic
    }
  };

  const handleOnMouseLeave = () => {
    if (onMouseEnter) {
      // Sidenav logic
    }
  };

  const renderSidenav = layout === "dashboard" && user;

  // ================= DEBUGGING START =================
  console.log("--- App State Check ---");
  console.log("Is Loading:", loading);
  console.log("User Object:", user);
  console.log("Current Layout:", layout);

  const shouldRenderSidenav = layout === "dashboard" && user;
  console.log("Should Render Sidenav?:", shouldRenderSidenav);
  console.log("------------------------");

  return (
    <ThemeProvider theme={darkMode ? themeDark : theme}>
      <CssBaseline />
      {loading ? (
        <MDBox
          display="flex"
          flexDirection="column"
          alignItems="center"
          justifyContent="center"
          height="100vh"
        >
          <Icon sx={{ fontSize: 60, color: "info.main", mb: 2 }}>hourglass_top</Icon>
          <MDBox mb={2}>
            <span style={{ fontSize: 24, fontWeight: 500, color: darkMode ? "white" : "black" }}>
              Loading Application...
            </span>
          </MDBox>
          <MDBox>
            <CircularProgress color="info" size={60} thickness={4} />
          </MDBox>
        </MDBox>
      ) : (
        <>
          {renderSidenav && (
            <Sidenav
              color={sidenavColor}
              brand={(transparentSidenav && !darkMode) || whiteSidenav ? brandDark : brandWhite}
              brandName="Suka Belanja App"
              onMouseEnter={handleOnMouseEnter}
              onMouseLeave={handleOnMouseLeave}
            />
          )}
          {layout === "dashboard" && user && <Configurator />}
          <Routes>
            <Route
              path="/authentication/sign-in"
              element={
                <PublicRoute>
                  <SignIn />
                </PublicRoute>
              }
            />
            <Route
              path="/authentication/sign-up"
              element={
                <PublicRoute>
                  <SignUp />
                </PublicRoute>
              }
            />
            {user &&
              SIDENAV_ROUTES[user.role] &&
              SIDENAV_ROUTES[user.role].routes.map(({ component: Component, route, name }) => (
                <Route
                  key={name}
                  path={`${SIDENAV_ROUTES[user.role].prefix}${route}`}
                  element={
                    <ProtectedRoute allowedRoles={[user.role]}>
                      <Component />
                    </ProtectedRoute>
                  }
                />
              ))}
            <Route
              path="/"
              element={
                <Navigate
                  to={user ? `/${user.role}/dashboard` : "/authentication/sign-in"}
                  replace
                />
              }
            />
            <Route
              path="*"
              element={
                <Navigate
                  to={user ? `/${user.role}/dashboard` : "/authentication/sign-in"}
                  replace
                />
              }
            />
          </Routes>
        </>
      )}
    </ThemeProvider>
  );
}
