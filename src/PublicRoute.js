import { Navigate } from "react-router-dom";
import PropTypes from "prop-types";
import { useAuth } from "context/AuthContext";

function PublicRoute({ children }) {
  const { user, loading } = useAuth();

  // Tunggu hingga pengecekan sesi selesai
  if (loading) {
    return <div>Loading...</div>;
  }

  // Jika pengecekan selesai dan TERNYATA PENGGUNA SUDAH LOGIN...
  if (user) {
    // ...maka alihkan mereka ke dashboard yang sesuai dengan rolenya.
    const defaultDashboard = `/${user.role}/dashboard`;
    return <Navigate to={defaultDashboard} replace />;
  }

  // Jika tidak ada user yang login, tampilkan halaman yang diminta (login/register).
  return children;
}

PublicRoute.propTypes = {
  children: PropTypes.node.isRequired,
};

export default PublicRoute;
