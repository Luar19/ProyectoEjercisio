import { useState } from "react";
import { Link } from "react-router-dom";
import {
  Field,
  FieldHint,
  FieldInput,
  FieldLabel,
  FormMessage,
  LoginPrompt,
  NoteMark,
  NoteText,
  PasswordControl,
  PasswordToggle,
  RegisterContent,
  RegisterEyebrow,
  RegisterForm,
  RegisterPageMain,
  RegisterShell,
  RegisterSubtitle,
  RegisterTitle,
  SubmitButton,
  WelcomeCopy,
  WelcomeEyebrow,
  WelcomeNote,
  WelcomePanel,
  WelcomeTitle,
} from "@/pages/RegisterPage/RegisterPage.styles.js";
import { REGISTER_PAGE_LABEL } from "@/pages/RegisterPage/RegisterPage.constants.js";
import { APP_PATHS } from "@/App.constants.js";

const EMPTY_FORM = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

export default function RegisterPage() {
  const [formData, setFormData] = useState(EMPTY_FORM);
  const [message, setMessage] = useState(null);
  const [showPasswords, setShowPasswords] = useState(false);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
    setMessage(null);
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      setMessage({ type: "error", text: "Las contraseñas no coinciden. Revísalas e inténtalo de nuevo." });
      return;
    }

    setMessage({
      type: "success",
      text: `¡Gracias, ${formData.name}! El formulario está completo. Para crear una cuenta real, hace falta conectar el servicio de registro.`,
    });
  };

  return (
    <RegisterPageMain aria-label={REGISTER_PAGE_LABEL}>
      <RegisterShell>
        <WelcomePanel>
          <div>
            <WelcomeEyebrow>Mercado Simple · Tu próximo favorito</WelcomeEyebrow>
            <WelcomeTitle>
              Las cosas buenas empiezan <span>aquí.</span>
            </WelcomeTitle>
            <WelcomeCopy>
              Crea tu perfil y prepárate para descubrir esos detalles que hacen más bonito lo cotidiano.
            </WelcomeCopy>
          </div>

          <WelcomeNote>
            <NoteMark aria-hidden="true">m</NoteMark>
            <NoteText>
              <strong>Qué bueno tenerte por aquí</strong>
              Un registro sencillo para empezar.
            </NoteText>
          </WelcomeNote>
        </WelcomePanel>

        <RegisterContent>
          <RegisterEyebrow>Empieza en un momento</RegisterEyebrow>
          <RegisterTitle>Crear cuenta</RegisterTitle>
          <RegisterSubtitle>
            Completa tus datos y únete a nuestra comunidad.
          </RegisterSubtitle>

          <RegisterForm onSubmit={handleSubmit}>
            <Field>
              <FieldLabel htmlFor="name">Nombre completo</FieldLabel>
              <FieldInput
                id="name"
                name="name"
                type="text"
                value={formData.name}
                onChange={handleChange}
                placeholder="¿Cómo te llamas?"
                autoComplete="name"
                autoCapitalize="words"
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
                autoComplete="email"
                required
              />
            </Field>

            <Field>
              <FieldLabel htmlFor="password">Contraseña</FieldLabel>
              <PasswordControl>
                <FieldInput
                  id="password"
                  name="password"
                  type={showPasswords ? "text" : "password"}
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Mínimo 6 caracteres"
                  autoComplete="new-password"
                  minLength={6}
                  aria-describedby="password-hint"
                  required
                />
                <PasswordToggle
                  type="button"
                  onClick={() => setShowPasswords((visible) => !visible)}
                  aria-label={showPasswords ? "Ocultar contraseñas" : "Mostrar contraseñas"}
                  aria-pressed={showPasswords}
                >
                  {showPasswords ? "Ocultar" : "Mostrar"}
                </PasswordToggle>
              </PasswordControl>
              <FieldHint id="password-hint">Usa al menos 6 caracteres.</FieldHint>
            </Field>

            <Field>
              <FieldLabel htmlFor="confirmPassword">Confirmar contraseña</FieldLabel>
              <FieldInput
                id="confirmPassword"
                name="confirmPassword"
                type={showPasswords ? "text" : "password"}
                value={formData.confirmPassword}
                onChange={handleChange}
                placeholder="Escríbela de nuevo"
                autoComplete="new-password"
                minLength={6}
                aria-invalid={message?.type === "error"}
                required
              />
            </Field>

            {message && (
              <FormMessage
                $error={message.type === "error"}
                role={message.type === "error" ? "alert" : "status"}
                aria-live="polite"
              >
                {message.text}
              </FormMessage>
            )}

            <SubmitButton type="submit">Crear mi cuenta</SubmitButton>
          </RegisterForm>

          <LoginPrompt>
            ¿Ya tienes una cuenta? <Link to={APP_PATHS.login}>Inicia sesión</Link>
          </LoginPrompt>
        </RegisterContent>
      </RegisterShell>
    </RegisterPageMain>
  );
}
