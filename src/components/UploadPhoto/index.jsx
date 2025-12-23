import React, { useState } from "react";
import { useForm } from "react-hook-form";
import {
  Dialog,
  DialogTitle,
  DialogContent,
  DialogActions,
  Button,
  Typography,
  Box,
  CircularProgress,
} from "@mui/material";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function UploadPhoto({ open, onClose, onUploadSuccess, currentUserId }) {
  const navigate = useNavigate();
  const [preview, setPreview] = useState(null);
  const [uploading, setUploading] = useState(false);
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();

  const handleFileChange = (event) => {
    const file = event.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setPreview(reader.result);
      };
      reader.readAsDataURL(file);
    } else {
      setPreview(null);
    }
  };

  const onSubmit = async (data) => {
    if (!data.photo || data.photo.length === 0) {
      alert("Vui lòng chọn ảnh");
      return;
    }

    setUploading(true);
    const formData = new FormData();
    formData.append("photo", data.photo[0]);

    try {
      await axios.post("/api/photo/photos/new", formData, {
        headers: {
          "Content-Type": "multipart/form-data",
        },
      });

      onUploadSuccess();
      handleClose();
      // Chuyển hướng đến trang photos của user sau khi upload thành công
      navigate(`/photos/${currentUserId}`);
    } catch (error) {
      console.error("Lỗi khi upload ảnh:", error);
      alert("Upload ảnh thất bại");
    } finally {
      setUploading(false);
    }
  };

  const handleClose = () => {
    setPreview(null);
    reset();
    onClose();
  };

  return (
    <Dialog open={open} onClose={handleClose} maxWidth="sm" fullWidth>
      <DialogTitle>Thêm ảnh mới</DialogTitle>
      <form onSubmit={handleSubmit(onSubmit)}>
        <DialogContent>
          <Box sx={{ mt: 2 }}>
            <input
              type="file"
              accept="image/*"
              {...register("photo", { required: "Vui lòng chọn ảnh" })}
              onChange={handleFileChange}
              style={{ width: "100%" }}
            />
            {errors.photo && (
              <Typography
                color="error"
                variant="caption"
                sx={{ mt: 1, display: "block" }}
              >
                {errors.photo.message}
              </Typography>
            )}

            {preview && (
              <Box sx={{ mt: 2 }}>
                <Typography variant="subtitle1">Xem trước:</Typography>
                <img
                  src={preview}
                  alt="Preview"
                  style={{
                    width: "100%",
                    maxHeight: "300px",
                    objectFit: "contain",
                  }}
                />
              </Box>
            )}
          </Box>
        </DialogContent>
        <DialogActions>
          <Button onClick={handleClose} disabled={uploading}>
            Hủy
          </Button>
          <Button type="submit" disabled={uploading}>
            {uploading ? <CircularProgress size={20} /> : "Tải lên"}
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}

export default UploadPhoto;
