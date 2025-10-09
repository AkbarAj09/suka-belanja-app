import { useEffect } from "react";
import { useLocation, NavLink, useNavigate } from "react-router-dom";
import PropTypes from "prop-types";
import List from "@mui/material/List";
import Divider from "@mui/material/Divider";
import Icon from "@mui/material/Icon";
import Button from "@mui/material/Button";
import Swal from "sweetalert2";
import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import SidenavCollapse from "examples/Sidenav/SidenavCollapse";
import SidenavRoot from "examples/Sidenav/SidenavRoot";
import sidenavLogoLabel from "examples/Sidenav/styles/sidenav";

import { useMaterialUIController, setMiniSidenav } from "context";
import { useAuth } from "context/AuthContext";
import SIDENAV_ROUTES from "../../routes";

const API_URL = process.env.REACT_APP_API_URL;

function Sidenav({ brand, brandName, ...rest }) {
  const [controller, dispatch] = useMaterialUIController();
  const { miniSidenav, transparentSidenav, whiteSidenav, darkMode } = controller;
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const closeSidenav = () => setMiniSidenav(dispatch, true);

  useEffect(() => {
    function handleMiniSidenav() {
      setMiniSidenav(dispatch, window.innerWidth < 1200);
    }

    window.addEventListener("resize", handleMiniSidenav);
    return () => window.removeEventListener("resize", handleMiniSidenav);
  }, [dispatch]);

  // === Role-based menu configuration ===
  const role = user ? user.role : null;
  const menuConfig = role ? SIDENAV_ROUTES[role] : null;

  console.log("User:", user);
  console.log("Role:", role);
  console.log("Menu Config:", menuConfig);

  // === Generate menu items ===
  const renderRoutes =
    menuConfig && menuConfig.routes.length > 0 ? (
      menuConfig.routes.map(({ name, icon, route }, index) => {
        const fullRoute = `${menuConfig.prefix}${route}`;
        console.log("Full route:", fullRoute);

        return (
          <NavLink key={index} to={fullRoute} style={{ textDecoration: "none" }}>
            <SidenavCollapse
              name={name}
              icon={icon}
              active={location.pathname.startsWith(fullRoute)}
            />
          </NavLink>
        );
      })
    ) : (
      <MDTypography px={2} color="text">
        Tidak ada menu untuk role ini
      </MDTypography>
    );

  // === Logout Function ===
  const handleLogout = async () => {
    const result = await Swal.fire({
      title: "Konfirmasi Logout",
      text: "Apakah Anda yakin ingin keluar dari Suka Belanja?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Ya, Keluar",
      cancelButtonText: "Batal",
    });

    if (result.isConfirmed) {
      try {
        const res = await fetch(`${API_URL}/logout`, {
          method: "POST",
          credentials: "include",
        });

        if (res.ok) {
          logout();
          navigate("/authentication/sign-in");
        } else {
          const data = await res.json();
          Swal.fire("Gagal", data.message || "Gagal logout dari server.", "error");
        }
      } catch (err) {
        Swal.fire("Error", "Tidak dapat menghubungi server.", "error");
      }
    }
  };

  return (
    <SidenavRoot
      {...rest}
      variant="permanent"
      ownerState={{ transparentSidenav, whiteSidenav, miniSidenav, darkMode }}
    >
      {/* === Header / Brand Section === */}
      <MDBox pt={3} pb={1} px={4} textAlign="center">
        <MDBox
          display={{ xs: "block", xl: "none" }}
          position="absolute"
          top={0}
          right={0}
          p={1.625}
          onClick={closeSidenav}
          sx={{ cursor: "pointer" }}
        >
          <MDTypography variant="h6" color="secondary">
            <Icon sx={{ fontWeight: "bold" }}>close</Icon>
          </MDTypography>
        </MDBox>

        <MDBox component={NavLink} to="/" display="flex" alignItems="center">
          {brand && <MDBox component="img" src={brand} alt="Brand" width="2rem" />}
          <MDBox width="100%" sx={(theme) => sidenavLogoLabel(theme, { miniSidenav })}>
            <MDTypography component="h6" variant="button" fontWeight="medium">
              {brandName}
            </MDTypography>
          </MDBox>
        </MDBox>
      </MDBox>

      <Divider light={darkMode} />

      {/* === Menu List === */}
      <List>{renderRoutes}</List>

      {/* === Logout Button === */}
      {user && (
        <MDBox p={2} mt="auto">
          <Button
            variant="contained"
            color="error"
            fullWidth
            onClick={handleLogout}
            startIcon={<Icon>logout</Icon>}
            sx={{ textTransform: "none", py: 1.2 }}
          >
            Logout
          </Button>
        </MDBox>
      )}
    </SidenavRoot>
  );
}

Sidenav.defaultProps = {
  brand: "",
};

Sidenav.propTypes = {
  brand: PropTypes.string,
  brandName: PropTypes.string.isRequired,
};

export default Sidenav;
