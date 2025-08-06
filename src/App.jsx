import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom';
import AddBook from "./components/custom/add-book/AddBook";
import AddStudent from "./components/custom/add-student/AddStudent";
import Dashboard from "./components/custom/dashboard/Dashboard";
import IssueBook from "./components/custom/issue-book/IssueBook";
import ProtectedRoute from "./components/custom/protected-route/ProtectedRoute";
import ReturnBook from "./components/custom/return-book/ReturnBook";
import Header from "./components/custom/header/Header";
import StudentsList from "./components/custom/students-list/StudentsList";
import LoginPage from "./components/custom/login-page/loginPage";
import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import EditStudent from './components/custom/edit-student/EditStudent';
import BookPopularityPredictor from './components/custom/book-popularity-predictor/BookPopularityPredictor';
import EditBook from './components/custom/edit-book/EditBook';

const queryClient = new QueryClient();

const App = () => {
  return (
    <QueryClientProvider client={queryClient}>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LoginPage />} />
        <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<><Header /><Dashboard /></>} />
          <Route path="/addBook" element={<><Header /><AddBook /></>} />
          <Route path="/books/:id" element={<><Header /><EditBook /></>} />
          <Route path="/students/:id" element={<><Header /><EditStudent /></>} />
          <Route path="/studentsList" element={<><Header /><StudentsList /></>} />
          <Route path="/addStudent" element={<><Header /><AddStudent /></>} />
          <Route path="/issueBook" element={<><Header /><IssueBook /></>} />
          <Route path="/returnBook" element={<><Header /><ReturnBook /></>} />
          <Route path="/book-popularity" element={<><Header /><BookPopularityPredictor /></>} />
          <Route path="*" element={<Navigate to="/" />} />
        </Route>
      </Routes>
    </BrowserRouter>
    </QueryClientProvider>
  )
}

export default App;