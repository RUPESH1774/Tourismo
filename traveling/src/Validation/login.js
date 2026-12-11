import * as yup from "yup";

const validationL = yup.object().shape({
    email:yup
    .string()
    .trim()
    .required("Enter The Email Address")
    .matches(),

    password:yup
    .string()
    .trim()
    .required("Enter The Password")
})

export {validationL}