import { useEffect } from "react";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";

import { registerUser, isAuthenticated } from "../../utils/auth";
import "./Auth.css";

export default function Register() {
  const navigate = useNavigate();

  // якщо вже залогінений — не пускаємо на register
  useEffect(() => {
    if (isAuthenticated()) {
      navigate("/", { replace: true });
    }
  }, [navigate]);

  return (
    <div className="auth">
      <div className="auth__box">
        <h2>Register the new account</h2>

        <Formik
          initialValues={{
            email: "",
            password: "",
            confirmPassword: "",
          }}
          validationSchema={Yup.object({
            email: Yup.string()
              .matches(
                /^[^\s@]+@[^\s@]+\.[A-Za-z]{3,}$/,
                "Invalid email format"
              )
              .required("Email is required"),
            password: Yup.string()
              .min(6, "Password must be at least 6 characters")
              .required("Password is required"),
            confirmPassword: Yup.string()
              .oneOf([Yup.ref("password")], "Passwords must match")
              .required("Confirm your password"),
          })}
          onSubmit={(values, { setFieldError }) => {
            try {
              registerUser(values.email, values.password);
              navigate("/", { replace: true });
            } catch (err) {
              setFieldError("email", err.message);
            }
          }}
        >
          <Form>
            <Field name="email" placeholder="E-mail" />
            <ErrorMessage name="email" component="div" className="error" />

            <Field
              name="password"
              type="password"
              placeholder="Password"
            />
            <ErrorMessage name="password" component="div" className="error" />

            <Field
              name="confirmPassword"
              type="password"
              placeholder="Retype password"
            />
            <ErrorMessage
              name="confirmPassword"
              component="div"
              className="error"
            />

            <p className="auth__switch">
              Already a member? <Link to="/login">Sign in</Link>
            </p>

            <button type="submit">SIGN ME UP</button>
          </Form>
        </Formik>
      </div>
    </div>
  );
}