import { useState } from 'react';
import emailjs from '@emailjs/browser';
import {
    Form,
    Field,
    FieldLabel,
    TextInput,
    TextArea,
    Question,
    RadioGroup,
    RadioOption,
    RadioInput,
    SubmitButton,
    FormNote
} from './RSVPForm.styled';

const SERVICE_ID = import.meta.env.VITE_EMAILJS_SERVICE_ID;
const TEMPLATE_ID = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
const PUBLIC_KEY = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

export const RSVPForm = () => {
    const [attendance, setAttendance] = useState('');
    const [sent, setSent] = useState(false);

    const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
        event.preventDefault();
        const form = event.currentTarget; // сохраняем ссылку заранее
        const formData = new FormData(form);

        try {
            await emailjs.send(
                SERVICE_ID,
                TEMPLATE_ID,
                {
                    guest_name: formData.get('guest_name') as string,
                    attendance: attendance === 'yes' ? 'Да, конечно!' : 'К сожалению, нет',
                    wishes: (formData.get('wishes') as string) || '—',
                    guest_song: (formData.get('guest_song') as string) || '—',
                },
                PUBLIC_KEY
            );
        } catch (error) {
            console.error('EmailJS error:', error);
        } finally {
            setAttendance('');
            setSent(true); // подпись появляется после отправки
            form.reset();
        }
    };

    return (
        <Form onSubmit={handleSubmit}>
            <Field>
                <FieldLabel htmlFor="guest-name">
                    Ваше имя и фамилия
                </FieldLabel>
                <TextInput
                    id="guest-name"
                    name="guest_name"
                    type="text"
                    required
                />
            </Field>

            <Field>
                <Question>
                    Будете ли Вы на нашей свадьбе?
                </Question>

                <RadioGroup>
                    <RadioOption $active={attendance === 'yes'}>
                        <RadioInput
                            type="radio"
                            name="attendance"
                            value="yes"
                            checked={attendance === 'yes'}
                            onChange={() => setAttendance('yes')}
                            required
                        />
                        Да, конечно!
                    </RadioOption>

                    <RadioOption $active={attendance === 'no'}>
                        <RadioInput
                            type="radio"
                            name="attendance"
                            value="no"
                            checked={attendance === 'no'}
                            onChange={() => setAttendance('no')}
                        />
                        К сожалению, нет
                    </RadioOption>
                </RadioGroup>
            </Field>

            <Field>
                <FieldLabel htmlFor="guest-wishes">
                    Особенности и пожелания
                </FieldLabel>
                <TextArea
                    id="guest-wishes"
                    name="wishes"
                    rows={2}
                />
            </Field>

            <Field>
                <FieldLabel htmlFor="guest-song">
                    Какую песню Вы бы хотели услышать на нашей свадьбе?
                </FieldLabel>
                <TextInput
                    id="guest-song"
                    name="guest_song"
                    type="text"
                />
            </Field>

            <SubmitButton type="submit">
                Отправить
            </SubmitButton>

            {sent && (
                <FormNote>
                    Ваш ответ отправлен молодожёнам!
                </FormNote>
            )}
        </Form>
    );
};
