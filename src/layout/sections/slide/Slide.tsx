import { useEffect, useRef, useState } from 'react';
import { RSVPForm } from './../../../components/RSPVForm/RSPVForm.tsx';
import styled from 'styled-components';

type Props = {
    slideData: {
        picture: string;
        withForm: boolean;
    };
};

const BASE_WIDTH = 620;

const SlideWrapper = styled.div`
  position: relative;
  width: 100%;
  max-width: ${BASE_WIDTH}px;
  margin: 0 auto;
  line-height: 0;
  overflow: hidden;
`;

const SlideImage = styled.img`
  display: block;
  width: 100%;
  height: auto;
  clip-path: inset(0 1px 0 0);
`;

const FormScaler = styled.div<{ $scale: number }>`
  position: absolute;
  top: 0; /* ← Подняли до идеального центра рамки */
  left: 0;
  width: ${BASE_WIDTH}px;
  height: ${({ $scale }) => `calc(100% / ${$scale})`};
  transform: scale(${({ $scale }) => $scale});
  transform-origin: top left;
  line-height: normal;
`;

export const Slide = ({ slideData }: Props) => {
    const { picture, withForm } = slideData;
    const wrapperRef = useRef<HTMLDivElement>(null);
    const [scale, setScale] = useState(1);

    useEffect(() => {
        if (!withForm || !wrapperRef.current) return;

        const updateScale = () => {
            if (wrapperRef.current) {
                const currentWidth = wrapperRef.current.offsetWidth;
                setScale(currentWidth / BASE_WIDTH);
            }
        };

        updateScale();
        window.addEventListener('resize', updateScale);
        return () => window.removeEventListener('resize', updateScale);
    }, [withForm]);

    return (
        <SlideWrapper ref={wrapperRef}>
            <SlideImage src={picture} alt="Свадебное приглашение" />

            {withForm && (
                <FormScaler $scale={scale}>
                    <RSVPForm />
                </FormScaler>
            )}
        </SlideWrapper>
    );
};
