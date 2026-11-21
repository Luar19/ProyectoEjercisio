import styled from "styled-components";

export const RegisterPageMain = styled.main`
  min-height: 62vh;
  display: grid;
  place-items: center;
  padding: 56px 20px;
  background: #f6f6f0;
`;

export const RegisterCard = styled.section`
  width: 100%;
  max-width: 480px;
  padding: 40px;
  border: 1px solid #e9e9e2;
  border-radius: 18px;
  background: #ffffff;
  box-shadow: 0 14px 35px rgba(38, 53, 45, 0.08);

  @media (max-width: 520px) {
    padding: 28px 20px;
  }
`;

export const RegisterTitle = styled.h1`
  margin-bottom: 8px;
  color: #26352d;
  font-family: "Manrope", sans-serif;
  font-size: clamp(1.7rem, 5vw, 2.25rem);
`;

export const RegisterSubtitle = styled.p`
  margin-bottom: 28px;
  color: #788078;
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
  font-size: 0.92rem;
  font-weight: 700;
`;

export const FieldInput = styled.input`
  width: 100%;
  height: 48px;
  border: 1px solid #dfe3dc;
  border-radius: 10px;
  padding: 0 14px;
  color: #26352d;
  background: #ffffff;
  transition: border-color 0.2s, box-shadow 0.2s;

  &::placeholder {
    color: #a1a69f;
  }

  &:focus {
    border-color: #355a45;
    box-shadow: 0 0 0 3px rgba(53, 90, 69, 0.12);
  }
`;

export const SubmitButton = styled.button`
  min-height: 48px;
  border: 0;
  border-radius: 10px;
  margin-top: 4px;
  color: #ffffff;
  background: #355a45;
  font-weight: 800;
  cursor: pointer;
  transition: background 0.2s, transform 0.2s;

  &:hover {
    background: #294836;
    transform: translateY(-1px);
  }
`;

export const FormMessage = styled.p`
  margin: 0;
  padding: 10px 12px;
  border-radius: 8px;
  color: #355a45;
  background: #edf3ee;
  font-size: 0.92rem;
`;

export const LoginPrompt = styled.p`
  margin: 24px 0 0;
  text-align: center;
  color: #788078;

  a {
    color: #355a45;
    font-weight: 800;
  }
`;
