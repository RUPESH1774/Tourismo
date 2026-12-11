import * as yup from "yup";

const validtionR = yup.object().shape({
  name: yup
    .string()
    .trim()
    .required("Enter Your Name")
    .min(2, "Name must be at least 2 characters"),

  email: yup
    .string()
    .trim()
    .email("Enter valid email")
    .required("Email is Required"),

  phonenumber: yup
    .string()
    .required("Phone number is required")
    .matches(
      /^[6-9][0-9]{9}$/,
      "Phone number must start with 6-9 and be exactly 10 digits",
    ),

  dob: yup
    .date()
    .typeError("Invalid Date")
    .required("Date of Birth is required"),

  address: yup.string().trim().required("Enter The Address"),

  gender: yup.string().required("Select Gender"),
  pincode: yup
    .string()
    .required("Pincode is required")
    .matches(/^[0-9]{6}$/, "Pincode must be 6 digits"),

  password: yup
    .string()
    .required("Password is required")
    .min(6, "Password must be at least 6 characters")
    .matches(
      /^(?=.*[A-Z])(?=.*[0-9])/,
      "Password must contain at least 1 uppercase letter and 1 number",
    ),
});

export default validtionR;
