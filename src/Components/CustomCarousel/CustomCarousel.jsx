import Slider from "react-slick";
import styled from "styled-components";
import { useState, useRef, useEffect, useCallback } from "react";
import "./CustomCarousel.css";

const StyledSlider = styled(Slider)`
  .slick-dots { 
    bottom : -40px;
  }
  .slick-slide > div {
    margin: 0 10px;
  }
  .slick-list {
    margin: 0 -10px;
  }
  .slick-dots li {
    width: 30px;
    button {
      width: 30px;
      height: 6px;
      padding: 0;
      background: white;
      border-radius: 4px;
      &::before {
        display: none;
      }
    }
    &.slick-active {
    button {
      background: ${(props) => props.theme.colors.blue.dark};
    }
  }
  }

  .slick-vertical {
    .slick-list {
      cursor: grab;
      user-select: none;
      
      &:active {
        cursor: grabbing;
      }
    }
  }
`;

// Custom carousel with custom settings acceptings and render function that returns jsx
const CustomCarousel = ({ style, settings, render }) => {
  const [isDragging, setIsDragging] = useState(false);
  const [startY, setStartY] = useState(0);
  const [startTime, setStartTime] = useState(0);
  const sliderRef = useRef(null);
  const isVertical = settings?.vertical;

  const handleMouseDown = useCallback((e) => {
    if (!isVertical) return;
    
    setIsDragging(true);
    setStartY(e.clientY);
    setStartTime(Date.now());
    
    document.body.style.cursor = 'grabbing';
    document.body.style.userSelect = 'none';
    e.preventDefault();
  }, [isVertical]);

  const handleMouseMove = useCallback((e) => {
    if (!isDragging || !isVertical) return;
    
    const deltaY = e.clientY - startY;
    const deltaTime = Date.now() - startTime;
    
    // Calculate velocity for swipe detection
    const velocity = Math.abs(deltaY) / deltaTime;
    
    if (Math.abs(deltaY) > 30 && velocity > 0.5) {
      if (sliderRef.current) {
        const slickInstance = sliderRef.current.querySelector('.slick-slider');
        if (slickInstance && slickInstance.slick) {
          if (deltaY > 0) {
            slickInstance.slick('slickNext');
          } else {
            slickInstance.slick('slickPrev');
          }
          setIsDragging(false);
        }
      }
    }
  }, [isDragging, startY, startTime, isVertical]);

  const handleMouseUp = useCallback(() => {
    if (!isVertical) return;
    
    setIsDragging(false);
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }, [isVertical]);

  const handleMouseLeave = useCallback(() => {
    if (!isVertical) return;
    
    setIsDragging(false);
    document.body.style.cursor = '';
    document.body.style.userSelect = '';
  }, [isVertical]);

  useEffect(() => {
    if (!isVertical) return;

    const container = sliderRef.current;
    if (!container) return;

    const slickList = container.querySelector('.slick-list');
    if (!slickList) return;

    // Add event listeners
    slickList.addEventListener('mousedown', handleMouseDown);
    slickList.addEventListener('mousemove', handleMouseMove);
    slickList.addEventListener('mouseup', handleMouseUp);
    slickList.addEventListener('mouseleave', handleMouseLeave);
    
    // Prevent text selection and default drag behavior
    slickList.addEventListener('selectstart', (e) => e.preventDefault());
    slickList.addEventListener('dragstart', (e) => e.preventDefault());

    return () => {
      slickList.removeEventListener('mousedown', handleMouseDown);
      slickList.removeEventListener('mousemove', handleMouseMove);
      slickList.removeEventListener('mouseup', handleMouseUp);
      slickList.removeEventListener('mouseleave', handleMouseLeave);
      slickList.removeEventListener('selectstart', (e) => e.preventDefault());
      slickList.removeEventListener('dragstart', (e) => e.preventDefault());
    };
  }, [isVertical, handleMouseDown, handleMouseMove, handleMouseUp, handleMouseLeave]);

  return (
    <div style={style} ref={sliderRef}>
      <StyledSlider {...settings}>{render()}</StyledSlider>
    </div>
  );
};

export default CustomCarousel;
