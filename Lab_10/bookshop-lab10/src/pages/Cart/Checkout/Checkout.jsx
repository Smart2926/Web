import "./Checkout.css";
import { Formik, Form, Field, ErrorMessage } from "formik";
import * as Yup from "yup";
import { useNavigate } from "react-router-dom";
import { useDispatch } from "react-redux";

import PrimaryButton from "../../../components/PrimaryButton/PrimaryButton";
import { clearCart } from "../../../redux/actions";
import { getAuthUser } from "../../../utils/auth";

const CheckoutSchema = Yup.object({
  firstName: Yup.string()
    .matches(/^[A-Za-z' -]+$/, "Only letters are allowed")
    .min(2, "First name must be at least 2 characters")
    .max(30, "First name must be at most 30 characters")
    .required("First name is required"),

  lastName: Yup.string()
    .matches(/^[A-Za-z' -]+$/, "Only letters are allowed")
    .min(2, "Last name must be at least 2 characters")
    .max(30, "Last name must be at most 30 characters")
    .required("Last name is required"),

  email: Yup.string()
    .matches(
      /^[^\s@]+@[^\s@]+\.[A-Za-z]{3,}$/,
      "Email must have a valid domain with at least 3 letters"
    )
    .required("Email is required"),

  phone: Yup.string()
    .matches(/^\d{7,12}$/, "Phone must contain 7–12 digits")
    .required("Phone number is required"),

  address: Yup.string()
    .min(5, "Address must be at least 5 characters")
    .max(100, "Address must be at most 100 characters")
    .required("Address is required"),
});

export default function Checkout() {
  const navigate = useNavigate();
  const dispatch = useDispatch();

  return (
    <div className="checkout">
      <h1 className="checkout__title">Checkout</h1>

      <Formik
        initialValues={{
          firstName: "",
          lastName: "",
          email: "",
          phone: "",
          address: "",
        }}
        validationSchema={CheckoutSchema}
        onSubmit={(values, { setSubmitting, resetForm }) => {
          console.log("Order data:", values);

          setSubmitting(false);
          resetForm();

          dispatch(clearCart()); 
          navigate("/success");  
        }}
      >
        {({ errors, setFieldValue }) => (
          <Form className="checkout__form">
            

            <div className="checkout__field">
              <label>First name</label>
              <Field name="firstName" placeholder="First name" />
              <ErrorMessage name="firstName" component="div" className="error" />
            </div>

            <div className="checkout__field">
              <label>Last name</label>
              <Field name="lastName" placeholder="Last name" />
              <ErrorMessage name="lastName" component="div" className="error" />
            </div>

            <div className="checkout__field">
              <label>Email</label>

              <div className="checkout__emailRow">
                <Field name="email" placeholder="Email" />
                <button
                  type="button"
                  className="checkout__fillBtn"
                  onClick={() => {
                    const email = getAuthUser();
                    if (email) {
                      setFieldValue("email", email);
                    }
                  }}
                >
                  Use my email
                </button>
              </div>

              <ErrorMessage name="email" component="div" className="error" />
            </div>

            <div className="checkout__field">
              <label>Phone</label>
              <Field name="phone" placeholder="Phone number" />
              <ErrorMessage name="phone" component="div" className="error" />
            </div>
            <div className="checkout__field">
              <label>Address</label>
              <Field name="address" placeholder="Delivery address" />
              <ErrorMessage name="address" component="div" className="error" />
            </div>

            <PrimaryButton type="submit">
              Place order
            </PrimaryButton>
          </Form>
        )}
      </Formik>
    </div>
  );
}