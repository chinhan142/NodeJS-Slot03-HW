# Bài 10: Hệ thống Blog Nhiều Vai Trò (MVC + Auth + Multer + Cascade Delete)

## 1. Danh sách Endpoints & Middlewares Áp dụng

| Method | Endpoint | Description | Middlewares |
| :--- | :--- | :--- | :--- |
| `GET` | `/api/posts` | Lấy danh sách toàn bộ bài viết | *None* |
| `GET` | `/api/posts/:id` | Lấy chi tiết bài viết và danh sách bình luận liên quan | *None* |
| `POST` | `/api/posts` | Tạo bài viết mới (kèm upload ảnh thumbnail qua field `thumbnail`) | `authenticate`, `handleThumbnailUpload` |
| `DELETE` | `/api/posts/:id` | Xóa bài viết và tự động xóa toàn bộ comment liên quan (Cascade Delete) | `authenticate`, `authorize('admin')` |
| `GET` | `/api/comments` | Lấy danh sách bình luận (có thể lọc qua `?postId=...`) | *None* |
| `POST` | `/api/comments` | Thêm bình luận mới cho bài viết | `authenticate` |

---

## 2. Các Kịch Bản Test (5 Test Scenarios)

### Scenario 1: Truy cập endpoint yêu cầu đăng nhập nhưng không có Authorization header (Unauthenticated)
- **Request**: `DELETE /api/posts/1` (Header: *không có Authorization*)
- **Status Code Mong Đợi**: `401 Unauthorized`
- **Response**:
  ```json
  {
    "success": false,
    "message": "Chưa đăng nhập"
  }
  ```

### Scenario 2: Xóa bài viết với vai trò `user` (Forbidden)
- **Request**: `DELETE /api/posts/1` (Header `Authorization: user`)
- **Status Code Mong Đợi**: `403 Forbidden`
- **Response**:
  ```json
  {
    "success": false,
    "message": "Không đủ quyền truy cập"
  }
  ```

### Scenario 3: Thêm comment vào bài viết không tồn tại
- **Request**: `POST /api/comments` (Header `Authorization: user`)
- **Body**:
  ```json
  {
    "postId": 9999,
    "content": "Bình luận thử nghiệm vào bài viết rác"
  }
  ```
- **Status Code Mong Đợi**: `404 Not Found`
- **Response**:
  ```json
  {
    "success": false,
    "message": "Bài viết không tồn tại"
  }
  ```

### Scenario 4: Admin xóa bài viết thành công và kích hoạt Cascade Delete các comment liên quan
- **Request**: `DELETE /api/posts/1` (Header `Authorization: admin`)
- **Status Code Mong Đợi**: `200 OK`
- **Response**:
  ```json
  {
    "success": true,
    "message": "Đã xóa bài viết ID 1 và 2 bình luận liên quan"
  }
  ```
- **Kiểm tra liên quan**: Gọi `GET /api/comments?postId=1` sẽ nhận về mảng rỗng `[]`.

### Scenario 5: Upload thumbnail quá dung lượng (> 2MB) khi tạo bài viết
- **Request**: `POST /api/posts` (Header `Authorization: user`, form-data: field `thumbnail` chứa file > 2MB)
- **Status Code Mong Đợi**: `400 Bad Request`
- **Response**:
  ```json
  {
    "success": false,
    "message": "File vượt quá dung lượng cho phép (2MB)"
  }
  ```
