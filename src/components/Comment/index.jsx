import React from "react";
import { useForm } from "react-hook-form";
import {
  Box,
  TextField,
  Button,
  Typography,
} from "@mui/material";
import axios from "axios";
import "./styles.css";

function Comment({ photoId, onCommentSuccess }) {
  const { register, handleSubmit, reset, formState: { errors, isSubmitting } } = useForm();

  const onSubmit = async (data) => {
    try {
      await axios.post(
        `/api/comment/commentsOfPhoto/${photoId}`,
        { comment: data.comment }
        
      );

      reset(); // Reset form sau khi gửi thành công
      if (onCommentSuccess) {
        onCommentSuccess(); // Thông báo cho component cha
      }
    } catch (error) {
      console.error("Lỗi khi thêm bình luận:", error);
      if (error.response?.status === 401) {
        alert("Bạn cần đăng nhập để bình luận");
      } else {
        alert("Đã xảy ra lỗi khi thêm bình luận");
      }
    }
  };

  return (
    <Box sx={{ mt: 2 }}>
      <Typography variant="h6" gutterBottom>
        Thêm bình luận:
      </Typography>
      <Box component="form" onSubmit={handleSubmit(onSubmit)}>
        <TextField
          fullWidth
          variant="outlined"
          size="small"
          placeholder="Viết bình luận..."
          {...register("comment", { 
            required: "Bình luận không được để trống" 
          })}
          error={!!errors.comment}
          helperText={errors.comment?.message}
          multiline
          maxRows={3}
          disabled={isSubmitting}
        />
        <Button 
          variant="contained" 
          type="submit"
          disabled={isSubmitting}
          sx={{ mt: 1 }}
        >
          {isSubmitting ? "..." : "Gửi"}
        </Button>
      </Box>
    </Box>
  );
}

export default Comment;
