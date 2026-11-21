import { useState } from "react";
import { Link } from "react-router-dom";
import {
  RegisterPageMain,
  RegisterCard,
  RegisterTitle,
  RegisterSubtitle,
  RegisterForm,
  Field,
  FieldLabel,
  FieldInput,
  SubmitButton,
  LoginPrompt,
  FormMessage,
} from "@/pages/RegisterPage/RegisterPage.styles.js";
import { REGISTER_PAGE_LABEL } from "@/pages/RegisterPage/RegisterPage.constants.js";
import { APP_PATHS } from "@/App.constants.js";

export default function RegisterPage() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [message, setMessage] = useState("");

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage("Las contraseñas no coinciden.");
      return;
    }

    setMessage(`¡Bienvenido/a, ${formData.name}! Tu cuenta fue creada.`);
    setFormData({ name: "", email: "", password: "", confirmPassword: "" });
  };

  return (
    <RegisterPageMain aria-label={REGISTER_PAGE_LABEL}>
      <RegisterCard>
        <RegisterTitle>Crear cuenta</RegisterTitle>
        <RegisterSubtitle>Completa tus datos para registrarte.</RegisterSubtitle>

        <RegisterForm onSubmit={handleSubmit}>
          <Field>
            <FieldLabel htmlFor="name">Nombre completo</FieldLabel>
            <FieldInput
              id="name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Tu nombre"
              required
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="email">Correo electrónico</FieldLabel>
            <FieldInput
              id="email"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="nombre@correo.com"
              required
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="password">Contraseña</FieldLabel>
            <FieldInput
              id="password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Mínimo 6 caracteres"
              minLength="6"
              required
            />
          </Field>

          <Field>
            <FieldLabel htmlFor="confirmPassword">Confirmar contraseña</FieldLabel>
            <FieldInput
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Repite la contraseña"
              minLength="6"
              required
            />
          </Field>

          {message && <FormMessage role="status">{message}</FormMessage>}

          <SubmitButton type="submit">Crear cuenta</SubmitButton>
        </RegisterForm>

        <LoginPrompt>
          ¿Ya tienes una cuenta? <Link to={APP_PATHS.login}>Inicia sesión</Link>
        </LoginPrompt>
      </RegisterCard>
    </RegisterPageMain>
  );
}
