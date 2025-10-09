import Icon from "@mui/material/Icon";

// PASTIKAN SEMUA IMPORT DI BAWAH INI MENGGUNAKAN DEFAULT IMPORT (TANPA {})
import AdminDashboard from "pages/admin/dashboard";
import ManageUsers from "pages/admin/usersData";
import SellerDashboard from "pages/seller/dashboard";
import MyProducts from "pages/seller/products";
import BuyerDashboard from "pages/buyer/dashboard";
import BuyerShop from "pages/buyer/shop";
import MyOrders from "pages/buyer/orders";

const SIDENAV_ROUTES = {
  admin: {
    prefix: "/admin",
    routes: [
      {
        name: "Dashboard",
        icon: <Icon>dashboard</Icon>,
        route: "/dashboard",
        component: AdminDashboard, // Ini harus berupa referensi fungsi, bukan objek
      },
      {
        name: "Manajemen Users",
        icon: <Icon>people</Icon>,
        route: "/users",
        component: ManageUsers,
      },
    ],
  },
  seller: {
    prefix: "/seller",
    routes: [
      {
        name: "Dashboard",
        icon: <Icon>dashboard</Icon>,
        route: "/dashboard",
        component: SellerDashboard,
      },
      {
        name: "Produk Saya",
        icon: <Icon>inventory_2</Icon>,
        route: "/products",
        component: MyProducts,
      },
    ],
  },
  buyer: {
    prefix: "/buyer",
    routes: [
      {
        name: "Dashboard",
        icon: <Icon>dashboard</Icon>,
        route: "/dashboard",
        component: BuyerDashboard,
      },
      {
        name: "Belanja",
        icon: <Icon>store</Icon>,
        route: "/shop",
        component: BuyerShop,
      },
      {
        name: "Pesanan Saya",
        icon: <Icon>receipt</Icon>,
        route: "/my-orders",
        component: MyOrders,
      },
    ],
  },
};

export default SIDENAV_ROUTES;
