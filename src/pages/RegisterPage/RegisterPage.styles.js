import styled from "styled-components";

export const RegisterPageMain = styled.main`
  min-height: 72vh;
  display: grid;
  place-items: center;
  padding: 64px 24px;
  background:
    radial-gradient(ellipse at 12% 18%, rgba(216, 225, 209, 0.42), transparent 34%),
    #f7f7f2;

  @media (max-width: 640px) {
    padding: 32px 16px;
  }
`;

export const RegisterShell = styled.div`
  width: min(100%, 1040px);
  display: grid;
  grid-template-columns: 0.9fr 1.1fr;
  overflow: hidden;
  border: 1px solid rgba(38, 53, 45, 0.08);
  border-radius: 28px;
  background: #ffffff;
  box-shadow: 0 28px 80px rgba(38, 53, 45, 0.12);

  @media (max-width: 760px) {
    grid-template-columns: 1fr;
  }
`;

export const WelcomePanel = styled.aside`
  position: relative;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  min-height: 620px;
  overflow: hidden;
  padding: 48px;
  color: #ffffff;
  background:
    radial-gradient(circle at 92% 8%, rgba(179, 199, 157, 0.25), transparent 30%),
    linear-gradient(145deg, #355a45 0%, #294836 100%);

  &::before,
  &::after {
    position: absolute;
    content: "";
    border: 1px solid rgba(255, 255, 255, 0.12);
    border-radius: 50%;
    pointer-events: none;
  }

  &::before {
    width: 310px;
    height: 310px;
    right: -138px;
    bottom: 42px;
  }

  &::after {
    width: 220px;
    height: 220px;
    right: -94px;
    bottom: 87px;
  }

  @media (max-width: 760px) {
    min-height: auto;
    padding: 34px 32px;
  }

  @media (max-width: 440px) {
    padding: 28px 24px;
  }
`;

export const WelcomeEyebrow = styled.p`
  margin: 0 0 26px;
  color: #d7e3d2;
  font-size: 0.72rem;
  font-weight: 800;
  letter-spacing: 0.16em;
  text-transform: uppercase;
`;

export const WelcomeTitle = styled.h2`
  max-width: 360px;
  margin: 0;
  font-family: "Manrope", sans-serif;
  font-size: clamp(2.35rem, 4vw, 3.45rem);
  font-weight: 700;
  letter-spacing: -0.065em;
  line-height: 1.06;

  span {
    color: #cbd9b9;
  }
`;

export const WelcomeCopy = styled.p`
  max-width: 340px;
  margin: 22px 0 0;
  color: rgba(255, 255, 255, 0.78);
  font-size: 1rem;
  line-height: 1.75;
`;

export const WelcomeNote = styled.div`
  position: relative;
  z-index: 1;
  display: flex;
  align-items: center;
  gap: 14px;
  margin-top: 40px;
  padding: 16px 18px;
  border: 1px solid rgba(255, 255, 255, 0.16);
  border-radius: 16px;
  background: rgba(255, 255, 255, 0.08);
  backdrop-filter: blur(8px);
`;

export const NoteMark = styled.span`
  display: grid;
  width: 42px;
  height: 42px;
  flex: 0 0 auto;
  place-items: center;
  border-radius: 13px;
  color: #294836;
  background: #dce7d2;
  font-size: 1.35rem;
  font-weight: 800;
`;

export const NoteText = styled.p`
  margin: 0;
  color: rgba(255, 255, 255, 0.82);
  font-size: 0.88rem;
  line-height: 1.5;

  strong {
    display: block;
    margin-bottom: 2px;
    color: #ffffff;
    font-size: 0.95rem;
  }
`;

export const RegisterContent = styled.section`
  align-self: center;
  padding: 56px 64px;

  @media (max-width: 900px) {
    padding: 48px 40px;
  }

  @media (max-width: 440px) {
    padding: 36px 24px;
  }
`;

export const RegisterEyebrow = styled.p`
  margin: 0 0 10px;
  color: #68806e;
  font-size: 0.74rem;
  font-weight: 800;
  letter-spacing: 0.12em;
  text-transform: uppercase;
`;

export const RegisterTitle = styled.h1`
  margin: 0 0 10px;
  color: #26352d;
  font-family: "Manrope", sans-serif;
  font-size: clamp(1.9rem, 4vw, 2.45rem);
  letter-spacing: -0.055em;
`;

export const RegisterSubtitle = styled.p`
  margin: 0 0 30px;
  color: #788078;
  font-size: 0.96rem;
  line-height: 1.6;
`;

export const RegisterForm = styled.form`
  display: grid;
  gap: 18px;
`;

export const Field = styled.div`
  display: grid;
  gap: 8px;
`;

export const FieldLabel = styled.label`
  color: #26352d;
  font-size: 0.87rem;
  font-weight: 700;
`;

export const FieldInput = styled.input`
  width: 100%;
  height: 50px;
  border: 1px solid #dfe3dc;
  border-radius: 12px;
  padding: 0 15px;
  color: #26352d;
  background: #ffffff;
  font: inherit;
  font-size: 0.94rem;
  transition: border-color 0.2s, box-shadow 0.2s, background 0.2s;

  &::placeholder {
    color: #a1a69f;
  }

  &:hover {
    border-color: #b8c5b8;
  }

  &:focus {
    border-color: #52735c;
    outline: none;
    box-shadow: 0 0 0 4px rgba(53, 90, 69, 0.11);
  }

  &[aria-invalid="true"] {
    border-color: #b94d48;
  }
`;

export const PasswordControl = styled.div`
  position: relative;

  ${FieldInput} {
    padding-right: 76px;
  }
`;

export const PasswordToggle = styled.button`
  position: absolute;
  top: 50%;
  right: 12px;
  padding: 6px 4px;
  transform: translateY(-50%);
  border: 0;
  color: #52735c;
  background: transparent;
  font-size: 0.78rem;
  font-weight: 800;
  cursor: pointer;

  &:hover {
    color: #294836;
  }
`;

export const FieldHint = styled.p`
  margin: 0;
  color: #879087;
  font-size: 0.78rem;
  line-height: 1.45;
`;

export const FormMessage = styled.p`
  margin: 0;
  padding: 12px 14px;
  border: 1px solid ${({ $error }) => ($error ? "#f0d2cf" : "#d7e5d8")};
  border-radius: 12px;
  color: ${({ $error }) => ($error ? "#8f3532" : "#355a45")};
  background: ${({ $error }) => ($error ? "#fff5f4" : "#f1f7f1")};
  font-size: 0.86rem;
  line-height: 1.55;
`;

export const SubmitButton = styled.button`
  min-height: 52px;
  border: 0;
  border-radius: 12px;
  margin-top: 2px;
  color: #ffffff;
  background: #355a45;
  font-size: 0.95rem;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.2s, transform 0.2s, box-shadow 0.2s;

  &:hover {
    transform: translateY(-1px);
    background: #294836;
    box-shadow: 0 8px 18px rgba(41, 72, 54, 0.18);
  }

  &:active {
    transform: translateY(0);
  }
`;

export const LoginPrompt = styled.p`
  margin: 24px 0 0;
  text-align: center;
  color: #788078;
  font-size: 0.88rem;

  a {
    color: #355a45;
    font-weight: 800;
    text-decoration: underline;
    text-decoration-color: transparent;
    text-underline-offset: 3px;
    transition: text-decoration-color 0.2s;

    &:hover {
      text-decoration-color: currentColor;
    }
  }
`;
