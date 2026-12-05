import { RSVPForm } from './../../../components/RSPVForm/RSPVForm.tsx'
import styled from 'styled-components';

type Props = {
    slideData: {
        picture: string;
        withForm: boolean;
    };
};

const SlideWrapper = styled.div`
    position: relative;
    width: 100%;
    max-width: 650px;
    margin: 0 auto;
    line-height: 0;
`;


const SlideImage = styled.img`
  display: block;
  width: 100%;
  height: auto;
  clip-path: inset(0 1px 0 0);
`;

export const Slide = ({ slideData }: Props) => {
    const { picture, withForm } = slideData;

    return (
        <SlideWrapper>
            <SlideImage src={picture}
                        alt="Свадебное приглашение" />


            {withForm && <RSVPForm />}
        </SlideWrapper>
    );
};