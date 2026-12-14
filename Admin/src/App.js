import { useEffect } from "react";
import { BrowserRouter, Navigate, Route, Routes } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { logout } from "./state";
import Layout from "./pages/layout";
import Blog from "./components/Blog";
import SeoBlog from "./components/SeoBlog";
import SeoBlogCreate from "./components/SeoBlogCreate";
import SeoBlogEdit from "./components/SeoBlogEdit";
import SeoBlogPreview from "./components/SeoBlogPreview";
import Login from "./pages/login";
import UserPage from "./components/Userpage";
import PreviewPage from "./pages/PreviewPage";
import Category from "./components/Category";
import Faq from "./components/Faq";
import FaqPreview from "./components/FaqPreview";
import CostEstimation from "./components/costEstimationHeadings";
import CostEstimationDetail from "./components/costEstimationLable";
import Offers from "./components/Offers";
import ProtectedRoute from "./components/ProtectedRoute";
import RoleBasedRoute from "./components/RoleBasedRoute";
import CaseStudy from "./components/CaseStudy";
import CaseStudyCreate from "./components/CaseStudyCreate";
import Authors from "./components/Authors";

function App() {
  const dispatch = useDispatch();
  const { isAuthenticated, user } = useSelector((state) => state.global);

  // Validate authentication on app load
  useEffect(() => {
    const validateAuth = () => {
      try {
        const authData = localStorage.getItem('authData');
        if (!authData) {
          dispatch(logout());
          return;
        }

        const parsed = JSON.parse(authData);
        if (!parsed.user || !parsed.user.id || !parsed.user.email) {
          dispatch(logout());
          return;
        }

        // Check if token exists (if you're using JWT tokens)
        if (parsed.token) {
          // You can add token validation logic here
          // For now, we'll just check if it exists
        }
      } catch (error) {
        console.error('Error validating auth:', error);
        dispatch(logout());
      }
    };

    validateAuth();
  }, [dispatch]);

  return (
    <div className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route
              path="/"
              element={isAuthenticated ? <Navigate to="/seo-blogs" replace /> : <Navigate to="/login" replace />}
            />
            {/* <Route path="/blog" element={<Blog />} /> */}
            <Route path="/seo-blogs" element={<SeoBlog />} />
            <Route path="/seo-blog-create" element={<SeoBlogCreate />} />
            <Route path="/seo-blog-edit/:id" element={<SeoBlogEdit />} />
            <Route path="/seo-blog-preview/:slug/:id" element={<SeoBlogPreview />} />
            <Route path="/seo-blog-preview/:id" element={<SeoBlogPreview />} />
            <Route path="/category" element={<Category />} />
            <Route path="/authors" element={<Authors />} />
            <Route path="/faqs" element={<Faq />} />
            <Route path="/faq-preview" element={<FaqPreview />} />
            <Route path="/userPage/:id" element={<UserPage />} />

            {/* Admin-only routes */}
            <Route path="/cost-estimation" element={<RoleBasedRoute requiredRole="ADMIN" />}>
              <Route index element={<CostEstimation />} />
            </Route>
            <Route path="/cost-estimation-detail/:headingId/:name" element={<RoleBasedRoute requiredRole="ADMIN" />}>
              <Route index element={<CostEstimationDetail />} />
            </Route>
            <Route path="/offers" element={<RoleBasedRoute requiredRole="ADMIN" />}>
              <Route index element={<Offers />} />
            </Route>
            <Route path="/casestudy" element={<CaseStudy />} />
            <Route path="/casestudy/create" element={<CaseStudyCreate />} />
            <Route path="/casestudy/edit/:id" element={<CaseStudyCreate />} />
          </Route>
        </Routes>
        <Routes>
          <Route path="/login" element={<Login />} />
          <Route path="/previewPage/:id" element={<PreviewPage />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
