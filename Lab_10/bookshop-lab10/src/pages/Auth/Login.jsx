import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { Link, useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import { loginUser } from "../../utils/auth";
import { loadUserCart } from "../../utils/cartStorage";
import { setCartState } from "../../redux/actions";

import "./Auth.css";

export default function Login() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <div className="auth">
      <div className="auth__box">
        <h2>Submit the form to sign in</h2>

        <Formik
          initialValues={{
            email: "",
            password: "",
          }}
          validationSchema={Yup.object({
            email: Yup.string()
              .email("Invalid email format")
              .required("Email is required"),
            password: Yup.string()
              .min(6, "Password must be at least 6 characters")
              .required("Password is required"),
          })}
          onSubmit={(values, { setFieldError }) => {
            try {
              // 1️⃣ login user
              loginUser(values.email, values.password);

              // 2️⃣ switch cart to this user
              
              dispatch(setCartState(loadUserCart(values.email)));

              // 3️⃣ redirect
              navigate("/", { replace: true });
            } catch (err) {
              setFieldError("email", err.message);
            }
          }}
        >
          <Form>
            <Field
              name="email"
              type="email"
              placeholder="E-mail"
              autoComplete="username"
            />
            <ErrorMessage name="email" component="div" className="error" />

            <Field
              name="password"
              type="password"
              placeholder="Password"
              autoComplete="current-password"
            />
            <ErrorMessage name="password" component="div" className="error" />

            <p className="auth__switch">
              Not a member? <Link to="/register">Sign up</Link>
            </p>

            <button type="submit">LOGIN ME</button>
          </Form>
        </Formik>
      </div>
    </div>
  );
}