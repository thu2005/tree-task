[![Review Assignment Due Date](https://classroom.github.com/assets/deadline-readme-button-22041afd0340ce965d47ae6ef1cefeee28c7c493a6346c4f15d667ab976d596c.svg)](https://classroom.github.com/a/YHSq4TPZ)
# To-Do App – Preliminary Assignment Submission

## 🚀 Project Setup & Usage 
- `npm install`  
- `npm run dev` (for local development)  
- `npm run build` (for production build)  
- `vercel --prod` (to deploy, if needed)

## 🔗 Deployed Web URL or APK file
✍️ https://web-track-naver-vietnam-ai-hackatho-liart.vercel.app/

## 🎥 Demo Video 
- https://youtu.be/yHOhTwK44xw

## 💻 Project Introduction

### a. Overview

TreeTask là ứng dụng quản lý công việc dành cho sinh viên, kết hợp gamification để biến việc hoàn thành task thành trải nghiệm thú vị. Mỗi task hoàn thành sẽ giúp cây của bạn phát triển, tạo động lực duy trì thói quen tốt và quản lý thời gian hiệu quả.

### b. Key Features & Function Manual

- **Quản lý task thông minh:** Thêm/sửa/xóa task, đặt deadline, ưu tiên, trạng thái (todo, in-progress, completed).
- **Subtask:** Chia nhỏ công việc lớn thành các subtask dễ quản lý.
- **Bộ lọc & tìm kiếm:** Lọc theo trạng thái, ưu tiên, deadline; tìm kiếm real-time.
- **Gamification:** Cây tiến hóa qua 5 giai đoạn, nhận nước khi hoàn thành task, auto-watering khi đủ 10 drops.
- **Streak & Missed Deadline:** Theo dõi streak hoàn thành liên tục, cảnh báo khi bỏ lỡ deadline, cây có thể “chết” nếu bỏ lỡ quá nhiều.
- **Achievement:** 9 loại thành tựu (first task, streak, tree growth, time-based, perfectionist...) với progress bar và unlock timestamp.
- **Pomodoro Timer + Music:** Tích hợp đồng hồ Pomodoro, playlist nhạc focus/Vpop, hỗ trợ dán link YouTube.
- **Dashboard:** Thống kê số task hoàn thành, streak, missed deadlines, tiến độ cây, lịch sử tưới nước.
- **Responsive UI:** Giao diện đẹp, tối ưu cho cả desktop và mobile, sử dụng Lucide icon.

### c. Unique Features (What’s special about this app?) 

- **Tree Growth Visualization:** Mỗi hành động năng suất đều giúp cây phát triển, tạo cảm giác thành tựu rõ rệt.
- **Tree Death & Revival:** Nếu bỏ lỡ deadline hoặc không hoàn thành task nhiều ngày, cây sẽ “chết” và phải hoàn thành task để hồi sinh.
- **Achievement System:** Đa dạng thành tựu, có cả time-based (Early Bird, Night Owl), streak, perfectionist.
- **Music Integration:** Vừa làm việc vừa nghe nhạc focus/Vpop, tăng trải nghiệm học tập.
- **Gamified Motivation:** Biến productivity thành game, giúp duy trì động lực lâu dài.

### d. Technology Stack and Implementation Methods

- **Frontend:** React 18, Tailwind CSS, React Router, Lucide React Icons
- **State Management:** React Context + Custom Hooks, localStorage persistence
- **Build Tool:** Vite
- **Deployment:** Vercel
- **Implementation:** Tách logic gamification, task, achievement thành custom hooks; UI component hóa tối ưu re-render; localStorage cho mọi dữ liệu.

### e. Service Architecture & Database structure (when used)

- **Frontend SPA:** Toàn bộ logic và UI chạy trên client, không cần backend.
- **Data Storage:** localStorage với các key: `tasks`, `treeProgress`, `achievements`.
- **Component Structure:**  
  - `src/components/` - UI components  
  - `src/pages/` - Route-based pages (dashboard, all-tasks, tree-progress, task-details)  
  - `src/hooks/` - useTasks, useTreeProgress, useAchievements  
- **No external DB:** Dữ liệu lưu trên trình duyệt, đảm bảo privacy và tốc độ.

## 🧠 Reflection

### a. If you had more time, what would you expand?

- Thêm social features: so sánh cây, chia sẻ thành tựu với bạn bè.
- Thêm dark mode, custom theme cho cây.
- Export dữ liệu, advanced analytics (biểu đồ productivity).
- Tích hợp notification, deadline reminder.
- Viết test tự động (Jest, React Testing Library).
- Triển khai backend cho sync đa thiết bị, đăng nhập user.

### b. If you integrate AI APIs more for your app, what would you do?

- Gợi ý task thông minh dựa trên lịch sử và thói quen.
- AI nhắc nhở khi có dấu hiệu “procrastination”.
- Phân tích productivity, đề xuất thời gian học/làm việc tối ưu.
- Tự động phân loại task, gợi ý subtask hoặc chia nhỏ công việc lớn.
- Chatbot hỗ trợ lên kế hoạch học tập/công việc cá nhân hóa.

## ✅ Checklist
- [x] Code runs without errors  
- [x] All required features implemented (add/edit/delete/complete tasks)  
- [x] All ✍️ sections are filled
