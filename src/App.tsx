import './App.css'
import {Slide} from './layout/sections/slide/Slide.tsx';
import p1 from './assets/page-1.jpg'
import p2 from './assets/page-2.jpg'
import p3 from './assets/page-3.jpg'
import p4 from './assets/page-4.jpg'
import p5 from './assets/page-5.jpg'
import p6 from './assets/page-6.jpg'
import p7 from './assets/page-7.jpg'
import p8 from './assets/page-8.jpg'
import p9 from './assets/page-9.jpg'
import p10 from './assets/page-10.jpg'
import styled from 'styled-components';

export function App() {
    const slideData = [
        {picture: p1, withForm: false},
        {picture: p2, withForm: false},
        {picture: p3, withForm: false},
        {picture: p4, withForm: false},
        {picture: p5, withForm: false},
        {picture: p6, withForm: false},
        {picture: p7, withForm: false},
        {picture: p8, withForm: false},
        {picture: p9, withForm: true},
        {picture: p10, withForm: false}
    ]

    const SlidesWrapper = styled.div`
      display: flex;
      flex-direction: column;
      
    `;

    return (
        <SlidesWrapper>
            {slideData.map((slideD => <Slide slideData={slideD}/>))}
        </SlidesWrapper>
    )
}

