import React, { useEffect } from "react";
import { RouterProvider, createBrowserRouter } from "react-router-dom";
import { AuthProvider } from "./components/shared/auth-context";
import { CartProvider } from "./components/store/CartContext";
import { PrivateRoute } from "./components/shared/PrivateRoute";

import Home from "./pages/Home";
import HomePageLayout from "./pages/pageLayouts/HomePageLayout";
import Transformation from "./pages/Transformation";
import Coaching from "./pages/Coaching";
import Training from "./pages/Training";
import Privacy from "./pages/Privacy";
import QuizLayout from "./pages/pageLayouts/QuizLayout";
import Error from "./pages/Error";
import CorpPageLayout from "./pages/pageLayouts/CorpPageLayout";
import UserPageLayout from "./pages/pageLayouts/UserPageLayout";
import UserProfile from "./pages/UserProfile";
import CorpMainPage from "./pages/CorpMainPage";
import Login from "./components/forms/Login";
import Register from "./components/forms/Register";
import CertificationsPage from "./pages/CertificationsPage";
import CertOverview from "./pages/certPages/CertOverview";
import CertLayout from "./pages/pageLayouts/CertLayout";
import SAAM from "./pages/certPages/SAAM";
import SAAP from "./pages/certPages/SAAP";
import SASC from "./pages/certPages/SASC";
import SAPM from "./pages/certPages/SAPM";
import QuizIntro from "./assessments/QuizIntro";
import QuizContainer from "./assessments/newLayoutQuiz/QuizContainer";
import PDFviewerPage from "./pages/PDFview/PDFviewerPage";
import EmailVerification from "./components/utils/EmailVerification";
import StoreFront from "./pages/StoreFront";
import Checkout from "./components/store/Checkout";
import OrderConfirmation from "./components/store/OrderConfirmation";
import ValidationNotice from "./pages/ValidationNotice";
import Terms from "./pages/Terms";
import ChangeEmail from "./components/forms/ChangeEmail";
import EmailChangeValidationNotice from "./pages/EmailChangeValidationNotice";
import PasswordResetRequest from "./components/forms/PasswordResetRequest";
import ResetPassword from "./components/forms/ResetPassword";
import PasswordRequestConfirmation from "./pages/PasswordRequestConfirmation";
import EmailChangeVerification from "./components/utils/EmailChangeVerification";
import OnlineCourseInquire from "./pages/OnlineCourseInquire";
import InstructorCourseInquiry from "./pages/InstructorCourseInquiry";
import StudyGuideInquiry from "./pages/StudyGuideInquiry";
import DiscountRequest from "./pages/DiscountRequest";
import AdminDashboard from "./pages/admin/AdminDashboard";
import RoleVerification from "./components/shared/RoleVerification";
import DashboardLayout from "./pages/admin/DashboardLayout";
import AllUsers from "./pages/admin/AllUsers";
import ManageTrainingClasses from "./pages/admin/ManageTrainingClasses";
import ListnRemoveClass from "./components/admin/ListnRemoveClass";
import UpdateTraining from "./components/admin/UpdateTraining";
import CourseView from "./pages/ProductList";
import UserEditForm from "./pages/admin/UserEditForm";
import AssignAssessment from "./components/admin/AssignAssessment";
import CertsAchieved from "./components/profileComponents/CertsAchieved";
import ProfilePageLayout from "./pages/pageLayouts/ProfilePageLayout";
import AssessmentsPurchased from "./components/profileComponents/AssessmentsPurchased";
import StudyGuidesPurchased from "./components/profileComponents/StudyGuidePurchased";
import EnrolledCourses from "./components/profileComponents/EnrolledCourses";
import EnrolledUsersView from "./components/admin/EnrolledUsersView";
import SPMAppPage from "./pages/SPMAppPage";
import PSPOAppPage from "./pages/PSPOAppPage";
import PostProduct from "./components/admin/PostProduct";
import CustomerPurchases from "./components/admin/CustomerPurchases";
import Purchases from "./components/customer/Purchases";

const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePageLayout />,
    errorElement: <Error />,
    children: [
      {
        index: true,
        element: <Home />,
      },
      {
        path: "verify-changed-email/:token",
        element: <EmailChangeVerification />,
      },
      {
        path: "verify-email/:token",
        element: <EmailVerification />,
      },
      {
        path: "reset-password/:token",
        element: <ResetPassword />,
      },
      {
        path: "validation",
        element: <ValidationNotice />,
      },
      {
        path: "email-verification-pending",
        element: <EmailChangeValidationNotice />,
      },
      {
        path: "password-reset",
        element: <PasswordResetRequest />,
      },
      {
        path: "password-confirmation",
        element: <PasswordRequestConfirmation />,
      },
      {
        path: "psm-prep",
        element: <SPMAppPage />,
      },
      {
        path: "pspo-prep",
        element: <PSPOAppPage />,
      },
      {
        path: "checkout",
        element: (
          <PrivateRoute>
            <Checkout />
          </PrivateRoute>
        ),
      },
      {
        path: "admin/dashboard",
        element: <DashboardLayout />,
        children: [
          {
            index: true,
            element: (
              <RoleVerification allowedRoles={["admin"]}>
                <AdminDashboard />
              </RoleVerification>
            ),
          },
          {
            path: "users",
            element: <AllUsers />,
          },
          {
            path: "assign-assessment",
            element: <AssignAssessment />,
          },
          {
            path: "edit-user",
            element: <UserEditForm />,
          },
          {
            path: "allcourses",
            element: <ListnRemoveClass />,
          },
          {
            path: "postcourse",
            element: <UpdateTraining />,
          },
          {
            path: "course-enrollments",
            element: <EnrolledUsersView />,
          },
          {
            path: "postproduct",
            element: <PostProduct />,
          },
          {
            path: "customerPurchases",
            element: <CustomerPurchases />,
          },
        ],
      },
      {
        path: "course-inquiry",
        element: <OnlineCourseInquire />,
      },

      {
        path: "study-guide-inquiry",
        element: <StudyGuideInquiry />,
      },
      {
        path: "discount-request",
        element: <DiscountRequest />,
      },
      {
        path: "login",
        element: <Login />,
      },
      {
        path: "signup",
        element: <Register />,
      },
      {
        path: "certifications",
        element: <CertificationsPage />,
      },
      {
        path: "privacy",
        element: <Privacy />,
      },
      {
        path: "terms",
        element: <Terms />,
      },
      {
        path: "safe",
        element: <h1 className="">SAFe Certification Page</h1>,
      },
      {
        path: "viewcert",
        element: <PDFviewerPage />,
      },

      {
        path: "store",
        element: <StoreFront />,
      },

      {
        path: "confirmation",
        element: <OrderConfirmation />,
      },

      {
        path: "certification",
        element: <CertLayout />,
        children: [
          {
            index: true,
            element: <SASC />,
          },
          {
            path: "saam",
            element: <SAAM />,
          },
          {
            path: "saap",
            element: <SAAP />,
          },
          {
            path: "sasc",
            element: <SASC />,
          },
          {
            path: "sapm",
            element: <SAPM />,
          },
          {
            path: "live-course-inquiry",
            element: <CourseView />, //<InstructorCourseInquiry />,
          },
        ],
      },

      {
        path: "corp",
        element: <CorpPageLayout />,
        children: [
          {
            index: true,
            element: <CorpMainPage />,
          },
          {
            path: "agiletransformation",
            element: <Transformation />,
          },
          {
            path: "agilecoaching",
            element: <Coaching />,
          },
          {
            path: "agiletraining",
            element: <Training />,
          },
          {
            path: "privacy",
            element: <Privacy />,
          },
        ],
      },
      {
        path: "assessment",
        element: <QuizLayout />,
        children: [
          {
            index: true,
            element: <CertOverview />,
          },
          {
            path: ":assessmentId",
            element: <QuizLayout />,
            children: [
              {
                index: true,
                element: <QuizIntro />,
              },
              {
                path: "assessment",
                element: <QuizContainer />,
              },
            ],
          },
        ],
      },
      {
        path: "user",
        element: <ProfilePageLayout />,
        children: [
          {
            index: true,
            element: <Purchases />,
          },
          {
            path: ":uid",
            element: <Purchases />,
          },
          {
            path: "purchases",
            element: <Purchases />,
          },
          {
            path: "certifications",
            element: <CertsAchieved />,
          },
          {
            path: "assessments",
            element: <AssessmentsPurchased />,
          },
          {
            path: "study-guides",
            element: <StudyGuidesPurchased />,
          },
          {
            path: "courses/live-class",
            element: <EnrolledCourses />,
          },
          {
            path: "courses/online",
            element: <h1>Hello</h1>,
          },
          {
            path: "profile-change",
            element: <ChangeEmail />,
          },
        ],
      },
    ],
  },
]);

function App() {
  return (
    <AuthProvider>
      <CartProvider>
        <RouterProvider router={router} />
      </CartProvider>
    </AuthProvider>
  );
}

export default App;
