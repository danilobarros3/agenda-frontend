import * as yup from "yup";

export const commitmentSchema = yup.object().shape({
  title: yup.string().required("Campo obrigatório"),
  description: yup.string().required("Campo obrigatório"),
  dateTime: yup.string().required("Campo obrigatório"),
});

export const initialCommitmentValues = {
  title: "",
  description: "",
  dateTime: new Date().toISOString().slice(0, 16), 
};