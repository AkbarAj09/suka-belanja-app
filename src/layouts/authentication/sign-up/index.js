import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import Card from "@mui/material/Card";
import Checkbox from "@mui/material/Checkbox";
import CircularProgress from "@mui/material/CircularProgress";
import MenuItem from "@mui/material/MenuItem";
import Select from "@mui/material/Select";
import InputLabel from "@mui/material/InputLabel";
import FormControl from "@mui/material/FormControl";
import Swal from "sweetalert2";

import MDBox from "components/MDBox";
import MDTypography from "components/MDTypography";
import MDInput from "components/MDInput";
import MDButton from "components/MDButton";

import { registerUser } from "api";

function RegisterPage() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("");
  const [agree, setAgree] = useState(false);
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();

  const validateForm = () => {
    if (!email || !password || !role) {
      Swal.fire({
        icon: "warning",
        title: "Form belum lengkap",
        text: "Harap isi semua field terlebih dahulu.",
      });
      return false;
    }
    if (!fullName) {
      Swal.fire({
        icon: "warning",
        title: "Nama Lengkap Kosong",
        text: "Harap isi nama lengkap Anda.",
      });
      return false;
    }
    if (!agree) {
      Swal.fire({
        icon: "warning",
        title: "Persetujuan Diperlukan",
        text: "Anda harus menyetujui Terms and Conditions.",
      });
      return false;
    }
    if (password.length < 6) {
      Swal.fire({
        icon: "warning",
        title: "Password Terlalu Pendek",
        text: "Password minimal 6 karakter.",
      });
      return false;
    }
    return true;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validateForm()) return;
    setLoading(true);

    try {
      const res = await registerUser(email, password, role, fullName);

      if (res.message === "User berhasil didaftarkan") {
        Swal.fire({
          icon: "success",
          title: "Registrasi Berhasil 🎉",
          text: `Akun berhasil dibuat. Username Anda adalah: ${res.user.username}`,
          confirmButtonText: "Lanjut ke Login",
        }).then(() => navigate("/authentication/sign-in"));
      } else {
        Swal.fire({
          icon: "error",
          title: "Gagal Registrasi",
          text: res.message || "Terjadi kesalahan pada server.",
        });
      }
    } catch (err) {
      Swal.fire({
        icon: "error",
        title: "Koneksi Error",
        text: "Tidak dapat terhubung ke server.",
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <MDBox
      display="flex"
      justifyContent="center"
      alignItems="center"
      minHeight="100vh"
      sx={{
        background: "linear-gradient(135deg, #93b0caff 0%, #97b5ddff 100%)",
        backgroundSize: "cover",
      }}
    >
      <Card sx={{ width: "100%", maxWidth: 420, p: 2, boxShadow: 5 }}>
        <MDBox
          variant="gradient"
          bgColor="info"
          borderRadius="lg"
          coloredShadow="success"
          mx={2}
          mt={-3}
          p={3}
          mb={2}
          textAlign="center"
        >
          <MDTypography variant="h4" fontWeight="medium" color="white" mt={1}>
            Buat Akun Baru
          </MDTypography>
          <MDTypography display="block" variant="button" color="white" my={1}>
            Daftar sebagai Buyer atau Seller
          </MDTypography>
        </MDBox>

        <MDBox px={3} pb={3}>
          <form onSubmit={handleSubmit}>
            <MDBox mb={2}>
              <MDInput
                type="text"
                label="FullName"
                variant="standard"
                fullWidth
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
              />
            </MDBox>

            <MDBox mb={2}>
              <MDInput
                type="email"
                label="Email"
                variant="standard"
                fullWidth
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </MDBox>

            <MDBox mb={2}>
              <MDInput
                type="password"
                label="Password"
                variant="standard"
                fullWidth
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </MDBox>

            <FormControl fullWidth variant="standard" sx={{ mb: 2 }}>
              <InputLabel id="role-label">Pilih Role</InputLabel>
              <Select labelId="role-label" value={role} onChange={(e) => setRole(e.target.value)}>
                <MenuItem value="buyer">Buyer</MenuItem>
                <MenuItem value="seller">Seller</MenuItem>
              </Select>
            </FormControl>

            <MDBox display="flex" alignItems="center" ml={-1}>
              <Checkbox checked={agree} onChange={() => setAgree(!agree)} />
              <MDTypography variant="button" fontWeight="regular" color="text">
                &nbsp;&nbsp;Saya setuju dengan&nbsp;
              </MDTypography>
              <MDTypography
                component="a"
                href="#"
                variant="button"
                fontWeight="bold"
                color="info"
                textGradient
              >
                Terms and Conditions
              </MDTypography>
            </MDBox>

            <MDBox mt={4} mb={1}>
              <MDButton type="submit" variant="gradient" color="info" fullWidth disabled={loading}>
                {loading ? <CircularProgress size={24} color="inherit" /> : "Daftar"}
              </MDButton>
            </MDBox>

            <MDBox mt={3} mb={1} textAlign="center">
              <MDTypography variant="button" color="text">
                Sudah punya akun?{" "}
                <MDTypography
                  component={Link}
                  to="/authentication/sign-in"
                  variant="button"
                  color="info"
                  fontWeight="medium"
                  textGradient
                >
                  Masuk
                </MDTypography>
              </MDTypography>
            </MDBox>
          </form>
        </MDBox>
      </Card>
    </MDBox>
  );
}

export default RegisterPage;
