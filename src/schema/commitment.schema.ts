import * as yup from "yup";

export const commitmentSchema = yup.object().shape({
  title: yup.string().required("Campo obrigatório"),
  description: yup.string().required("Campo obrigatório"),
  date: yup.date().required("Campo obrigatório"),
});

export const initialCommitmentValues = {
  title: "",
  description: "",
  date: new Date(),
};