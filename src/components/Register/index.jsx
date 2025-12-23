import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Button,
  TextField,
  Box,
  Typography,
  Alert,
  CircularProgress,
  Grid,
} from "@mui/material";
import axios from "axios";
import "./styles.css";

function Register() {
  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm();

  
  
  const [isLoading, setIsLoading] = useState(false);
  const [registerSuccess, setRegisterSuccess] = useState(false);
  const [registerError, setRegisterError] = useState(null);

  // Watch password field for confirmation
  const password = watch("password");

  const onSubmit = async (data) => {
    setIsLoading(true);
    setRegisterError(null);

    try {
      // Gọi API đăng ký
      const response = await axios.post("/api/register", {
        login_name: data.login_name,
        password: data.password,
        first_name: data.first_name,
        last_name: data.last_name,
        location: data.location || "",
        description: data.description || "",
        occupation: data.occupation || ""
      });

      if (response.status === 200) {
        setRegisterSuccess(true);
        alert("Dang ky thanh cong")
        
       
      }
    } catch (error) {
      setRegisterError(error.response?.data || "Đăng ký thất bại");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Box className="register-container">
      <Box className="register-form">
        <Typography variant="h4" component="h1" gutterBottom>
          Đăng ký tài khoản
        </Typography>

        {registerSuccess ? (
          <Alert severity="success">
            Đăng ký thành công! Vui lòng đăng nhập để tiếp tục.
          </Alert>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)}>
            <Grid container spacing={2}>
              <Grid item xs={12} sm={6}>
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
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Họ"
                  variant="outlined"
                  margin="normal"
                  {...register("last_name", {
                    required: "Vui lòng nhập họ",
                  })}
                  error={!!errors.last_name}
                  helperText={errors.last_name?.message}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Tên"
                  variant="outlined"
                  margin="normal"
                  {...register("first_name", {
                    required: "Vui lòng nhập tên",
                  })}
                  error={!!errors.first_name}
                  helperText={errors.first_name?.message}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  label="Nghề nghiệp"
                  variant="outlined"
                  margin="normal"
                  {...register("occupation")}
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Địa điểm"
                  variant="outlined"
                  margin="normal"
                  {...register("location")}
                />
              </Grid>
              
              <Grid item xs={12}>
                <TextField
                  fullWidth
                  label="Mô tả"
                  variant="outlined"
                  margin="normal"
                  multiline
                  rows={3}
                  {...register("description")}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="password"
                  label="Mật khẩu"
                  variant="outlined"
                  margin="normal"
                  {...register("password", {
                    required: "Vui lòng nhập mật khẩu",
                    minLength: {
                      value: 6,
                      message: "Mật khẩu phải có ít nhất 6 ký tự"
                    }
                  })}
                  error={!!errors.password}
                  helperText={errors.password?.message}
                />
              </Grid>
              
              <Grid item xs={12} sm={6}>
                <TextField
                  fullWidth
                  type="password"
                  label="Xác nhận mật khẩu"
                  variant="outlined"
                  margin="normal"
                  {...register("confirmPassword", {
                    required: "Vui lòng xác nhận mật khẩu",
                    validate: value => value === password || "Mật khẩu không khớp"
                  })}
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword?.message}
                />
              </Grid>
            </Grid>

            {registerError && (
              <Alert severity="error" sx={{ mt: 2 }}>
                {typeof registerError === 'string' ? registerError : registerError.message || "Đăng ký thất bại"}
              </Alert>
            )}

            <Button
              type="submit"
              fullWidth
              variant="contained"
              sx={{ mt: 3, mb: 2 }}
              disabled={isLoading}
            >
              {isLoading ? <CircularProgress size={24} /> : "Đăng ký"}
            </Button>
          </form>
        )}
      </Box>
    </Box>
  );
}

export default Register;
