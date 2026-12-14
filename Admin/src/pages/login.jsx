import React, { useState } from "react";
import { useForm } from "react-hook-form";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";
import { login } from "../state";
import "./login.css";
import { toast } from "react-toastify";
import Config from "../config";
import { FaEye, FaEyeSlash } from "react-icons/fa";
const API = Config.REACT_APP_API_URL;

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();
  const dispatch = useDispatch();
  const [loginError, setLoginError] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const onSubmit = async (data) => {
    try {
      // const response = await axios.post(
      //   `http://192.168.0.106:8081/api/logIn`,
      //   data
      // );
      const response = await axios.post(`${API}logIn`, data);
      if (response.status === 200) {
        // Assuming the API returns user data and token
        const userData = response.data.response;
        const token = response.data.token || response.data.accessToken;
        // Dispatch login action with user data and token
        dispatch(
          login({
            user: {
              id: userData._id || userData.id,
              email: userData.email,
              role: userData.role || "USER",
            },
            token,
          }),
        );

        navigate("/seo-blogs");
        toast.success("Login successful!", {
          autoClose: 2000,
        });
      } else {
        setLoginError("Invalid credentials");
        toast.error("Invalid credentials", {
          autoClose: 2000,
        });
      }
    } catch (error) {
      console.error("Login error:", error);
      setLoginError("Login failed. Please try again.");
      toast.error("Login failed. Please try again.", {
        autoClose: 2000,
      });
    }
  };

  return (
    <div className="login-page">
      {/* LEFT */}
      <div className="login-left">
        <div className="login-card">
          <img
            src="https://www.rowthtech.com/Assets/logo.webp"
            alt="RowthTech Logo"
            className="login-logo"
          />

          <h2 className="login-title">RowthTech Admin Login</h2>

          <form
            onSubmit={handleSubmit(onSubmit)}
            className="manual__login--form"
          >
            <div className="input-group">
              <label>Email *</label>

              <input
                type="text"
                placeholder="Enter email"
                {...register("email", {
                  required: "Email is required",
                  validate: {
                    noSpaces: (value) =>
                      !/\s/.test(value) || "Email should not contain spaces",
                  },
                })}
              />

              {errors.email && <p className="error">{errors.email.message}</p>}
            </div>

            <div className="input-group">
              <label>Password *</label>

              <div className="password-wrapper">
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter password"
                  {...register("password", {
                    required: "Password is required",
                    validate: {
                      noSpaces: (value) =>
                        !/\s/.test(value) ||
                        "Password should not contain spaces",
                    },
                  })}
                />

                <button
                  type="button"
                  className="password-toggle"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? <FaEyeSlash /> : <FaEye />}
                </button>
              </div>

              {errors.password && (
                <p className="error">{errors.password.message}</p>
              )}
            </div>

            <button type="submit" className="btn btn--manual fw-bold">
              Log In
            </button>

            {loginError && <p className="error">{loginError}</p>}
          </form>
        </div>
      </div>

      {/* RIGHT */}
      <div className="login-right"></div>
    </div>
  );
};

export default Login;
