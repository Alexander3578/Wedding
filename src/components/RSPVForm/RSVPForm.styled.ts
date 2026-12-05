import styled from 'styled-components';
import { theme, rgba } from '../../styles/Theme';

const { accent, font, primaryBg, light } = theme.colors;

export const Form = styled.form`
  position: absolute;
  left: 13%;
  top: 17%;
  width: 74%;
  height: 67%;

  display: flex;
  flex-direction: column;
  justify-content: center;
  gap: 20px;

  line-height: 1.2;
  color: ${font};
`;

export const Field = styled.div`
  display: flex;
  flex-direction: column;
  gap: 7px;
`;

export const FieldLabel = styled.label`
  font-family: Georgia, serif;
  font-size: 13px;
  font-style: italic;
  color: ${font};
`;

const fieldStyles = `
  width: 100%;
  min-width: 0;
  padding: 8px;

  border: 1px solid ${rgba(accent, 0.55)};
  border-radius: 6px;
  background: ${rgba(primaryBg, 0.79)};

  color: ${font};
  font: 14px Georgia, serif;

  &:focus {
    outline: 1px solid ${accent};
  }
`;

export const TextInput = styled.input`
  ${fieldStyles};
  height: 43px;
`;

export const TextArea = styled.textarea`
  ${fieldStyles};
  min-height: 60px;
  max-height: 160px;

  resize: none; /* ушки-ползунок убрали */
  field-sizing: content;
`;

export const Question = styled.p`
  font-family: Georgia, serif;
  font-size: 13px;
  font-style: italic;
  text-align: center;
`;

export const RadioGroup = styled.div`
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const RadioOption = styled.label<{ $active: boolean }>`
  display: flex;
  align-items: center;
  min-height: 52px;
  padding: 12px;

  border-radius: 6px;
  background: ${({ $active }) => ($active ? rgba(accent, 0.42) : rgba(accent, 0.18))};

  color: ${font};
  font: italic 13px Georgia, serif;

  cursor: pointer;
  transition: background 0.2s ease;

  &:hover {
    background: ${({ $active }) => $active ? rgba(accent, 0.42) : rgba(accent, 0.28)};
  }
`;

export const RadioInput = styled.input`
  margin-right: 9px;
  accent-color: ${accent};
`;

export const SubmitButton = styled.button`
  width: 100%;
  min-height: 43px;

  border: none;
  border-radius: 25px;

  background: ${accent};
  color: ${light};

  font: italic 15px Georgia, serif;
  cursor: pointer;

  transition: opacity 0.2s ease;

  &:hover {
    opacity: 0.85;
  }
`;

export const FormNote = styled.p`
  font-family: Georgia, serif;
  font-size: 12px;
  font-style: italic;
  text-align: center;
`;
