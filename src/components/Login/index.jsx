import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Button,
  TextField,
  Box,
  Typography,
  Alert,
  CircularProgress,
} from "@mui/material";
import axios from "axios";
import "./styles.css";

function Login({ onLogin }) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const [isLoading, setIsLoading] = useState(false);
  const [loginSuccess, setLoginSuccess] = useState(false);
  const [loginError, setLoginError] = useState(null);

  const onSubmit = async (data) => {
    setIsLoading(true);
    setLoginError(null);

    try {
      // Gọi API login
      const response = await axios.post("/api/admin/login", {
        login_name: data.login_name,
        password: data.password,
      });

      if (response.status === 200) {
        setLoginSuccess(true);
        // Gọi hàm onLoginSuccess từ props để cập nhật state ở App.js
        onLogin(response.data.user);
      }
    } catch (error) {
      setLoginError(error.response?.data?.error || "Đăng nhập thất bại");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box className="login-container">
      <Box className="login-form">
        <Typography variant="h4" component="h1" gutterBottom>
          Đăng nhập
        </Typography>

        {loginSuccess ? (
          <Alert severity="success">
            Đăng nhập thành công! Đang chuyển hướng...
          </Alert>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <TextField
              fullWidth
              label="Tên đăng nhập"
              variant="outlined"
              margin="normal"
              {...register("login_name", {
                required: "Vui lòng nhập tên đăng nhập",
              })}
              error={!!errors.login_name}
              helperText={errors.login_name?.message}
            />

            <TextField
              fullWidth
              type="password"
              label="Mật khẩu"
              variant="outlined"
              margin="normal"
              {...register("password", {
                required: "Vui lòng nhập mật khẩu",
              })}
              error={!!errors.password}
              helperText={errors.password?.message}
            />

            {loginError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {loginError}
              </Alert>
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={isLoading}
            >
              {isLoading ? <CircularProgress size={24} /> : "Đăng nhập"}
            </Button>
          </form>
        )}
      </Box>
    </Box>
  );
}

export default Login;
